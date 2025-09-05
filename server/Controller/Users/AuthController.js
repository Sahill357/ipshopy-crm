const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../../Config/db');
const { v4: uuidv4 } = require('uuid');

class AuthController {
  static async checkEmail(req, res) {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({
          success: false,
          message: 'Email is required'
        });
      }

      const [users] = await db.execute(
        'SELECT id, uuid, role, name, email, password_set, is_active FROM users WHERE email = ? AND deleted_at IS NULL',
        [email]
      );

      if (users.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'No user found with this email address. Please check your email or contact your administrator.'
        });
      }

      const user = users[0];

      if (!user.is_active) {
        return res.status(403).json({
          success: false,
          message: 'Account is deactivated. Please contact administrator.'
        });
      }

      return res.status(200).json({
        success: true,
        data: {
          user: {
            id: user.uuid,
            name: user.name,
            email: user.email,
            role: user.role
          },
          hasPassword: user.password_set === 1
        }
      });

    } catch (error) {
      console.error('Check email error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  static async setPassword(req, res) {
    try {
      const { email, password } = req.body;

      // Validation
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Email and password are required'
        });
      }

      // Password strength validation
      if (password.length < 8) {
        return res.status(400).json({
          success: false,
          message: 'Password must be at least 8 characters long'
        });
      }

      const [users] = await db.execute(
        'SELECT id, uuid, role, name, email, password_set, is_active FROM users WHERE email = ? AND deleted_at IS NULL',
        [email]
      );

      if (users.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      const user = users[0];

      if (!user.is_active) {
        return res.status(403).json({
          success: false,
          message: 'Account is deactivated'
        });
      }

      if (user.password_set) {
        return res.status(400).json({
          success: false,
          message: 'Password already set for this account'
        });
      }

      // Hash password
      const saltRounds = 12;
      const passwordHash = await bcrypt.hash(password, saltRounds);

      // Update user with password
      await db.execute(
        'UPDATE users SET password_hash = ?, password_set = 1, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [passwordHash, user.id]
      );

      // Generate JWT token for immediate login
      const token = jwt.sign(
        {
          userId: user.id,
          uuid: user.uuid,
          email: user.email,
          role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
      );

      // Set HTTP-only cookie
      res.cookie('authToken', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
      });

      // Determine redirect path based on role
      const redirectMap = {
        'ADMIN': '/admin/dashboard',
        'TL': '/tl/dashboard',
        'EXEC': '/exec/dashboard'
      };

      return res.status(200).json({
        success: true,
        message: 'Password set successfully and logged in',
        data: {
          user: {
            id: user.id, // Use database ID, not UUID
            uuid: user.uuid,
            name: user.name,
            email: user.email,
            role: user.role
          },
          redirectTo: redirectMap[user.role] || '/dashboard'
        }
      });

    } catch (error) {
      console.error('Set password error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Login with email and password
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Email and password are required'
        });
      }

      const [users] = await db.execute(
        'SELECT id, uuid, role, name, email, password_hash, password_set, is_active, failed_login_attempts, locked_until FROM users WHERE email = ? AND deleted_at IS NULL',
        [email]
      );

      if (users.length === 0) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password'
        });
      }

      const user = users[0];

      if (!user.is_active) {
        return res.status(403).json({
          success: false,
          message: 'Account is deactivated'
        });
      }

      if (!user.password_set) {
        return res.status(400).json({
          success: false,
          message: 'Password not set. Please set your password first.'
        });
      }

      // Check if account is locked
      if (user.locked_until && new Date() < new Date(user.locked_until)) {
        return res.status(423).json({
          success: false,
          message: 'Account is temporarily locked due to too many failed login attempts. Please try again later.'
        });
      }

      // Verify password
      const isPasswordValid = await bcrypt.compare(password, user.password_hash);

      if (!isPasswordValid) {
        // Increment failed login attempts
        const failedAttempts = user.failed_login_attempts + 1;
        let lockUntil = null;

        // Lock account after 5 failed attempts for 30 minutes
        if (failedAttempts >= 5) {
          lockUntil = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes
        }

        await db.execute(
          'UPDATE users SET failed_login_attempts = ?, locked_until = ? WHERE id = ?',
          [failedAttempts, lockUntil, user.id]
        );

        return res.status(401).json({
          success: false,
          message: 'Invalid email or password'
        });
      }

      // Reset failed login attempts on successful login
      await db.execute(
        'UPDATE users SET failed_login_attempts = 0, locked_until = NULL, last_login = CURRENT_TIMESTAMP WHERE id = ?',
        [user.id]
      );

      // Generate JWT token
      const token = jwt.sign(
        {
          userId: user.id,
          uuid: user.uuid,
          email: user.email,
          role: user.role,
          name: user.name
        },
        process.env.JWT_SECRET || 'fallback-secret-key',
        { expiresIn: '24h' }
      );

      // Set HTTP-only cookie
      res.cookie('authToken', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
      });

      // Log successful login (temporarily disabled for debugging)
      // await AuthController.logAction(user.id, 'LOGIN', 'user', user.uuid, req);

      // Return user data (without password)
      return res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
          user: {
            id: user.id, // Use database ID, not UUID
            uuid: user.uuid,
            name: user.name,
            email: user.email,
            role: user.role
          },
          redirectTo: AuthController.getRedirectPath(user.role)
        }
      });

    } catch (error) {
      console.error('Login error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Logout user
  static async logout(req, res) {
    try {
      // Clear the auth cookie
      res.clearCookie('authToken');

      // Log logout action if user is authenticated
      if (req.user) {
        await AuthController.logAction(req.user.userId, 'LOGOUT', 'user', req.user.uuid, req);
      }

      return res.status(200).json({
        success: true,
        message: 'Logged out successfully'
      });

    } catch (error) {
      console.error('Logout error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Get current user profile
  static async getCurrentUser(req, res) {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Not authenticated'
        });
      }

      const [users] = await db.execute(
        'SELECT id, uuid, role, name, email, is_active, created_at, last_login FROM users WHERE id = ? AND deleted_at IS NULL',
        [req.user.userId]
      );

      if (users.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      const user = users[0];

      return res.status(200).json({
        success: true,
        data: {
          user: {
            id: user.id, // Use database ID, not UUID
            uuid: user.uuid,
            name: user.name,
            email: user.email,
            role: user.role,
            isActive: user.is_active,
            createdAt: user.created_at,
            lastLogin: user.last_login
          }
        }
      });

    } catch (error) {
      console.error('Get current user error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Helper method to determine redirect path based on role
  static getRedirectPath(role) {
    switch (role) {
      case 'ADMIN':
        return '/admin/dashboard';
      case 'TL':
        return '/tl/dashboard';
      case 'EXEC':
        return '/exec/dashboard';
      default:
        return '/dashboard';
    }
  }

  // Helper method to log actions
  static async logAction(userId, action, targetType, targetId, req) {
    try {
      const metadata = {
        timestamp: new Date().toISOString(),
        endpoint: req.originalUrl,
        method: req.method
      };

      await db.execute(
        'INSERT INTO audit_logs (actor_user_id, action, target_type, target_id, metadata, ip_address, user_agent, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)',
        [
          userId,
          action,
          targetType,
          targetId,
          JSON.stringify(metadata),
          req.ip || req.connection.remoteAddress,
          req.get('User-Agent') || null
        ]
      );
    } catch (error) {
      console.error('Error logging action:', error);
      // Don't throw error, just log it
    }
  }

  // Change password for authenticated users
  static async changePassword(req, res) {
    try {
      const { currentPassword, newPassword, confirmPassword } = req.body;

      if (!currentPassword || !newPassword || !confirmPassword) {
        return res.status(400).json({
          success: false,
          message: 'Current password, new password, and confirm password are required'
        });
      }

      if (newPassword !== confirmPassword) {
        return res.status(400).json({
          success: false,
          message: 'New passwords do not match'
        });
      }

      if (newPassword.length < 8) {
        return res.status(400).json({
          success: false,
          message: 'New password must be at least 8 characters long'
        });
      }

      const [users] = await db.execute(
        'SELECT id, password_hash FROM users WHERE id = ? AND deleted_at IS NULL',
        [req.user.userId]
      );

      if (users.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      const user = users[0];

      // Verify current password
      const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password_hash);

      if (!isCurrentPasswordValid) {
        return res.status(401).json({
          success: false,
          message: 'Current password is incorrect'
        });
      }

      // Hash new password
      const saltRounds = 12;
      const newPasswordHash = await bcrypt.hash(newPassword, saltRounds);

      // Update password
      await db.execute(
        'UPDATE users SET password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [newPasswordHash, user.id]
      );

      // Log the action
      await AuthController.logAction(req.user.userId, 'CHANGE_PASSWORD', 'user', req.user.uuid, req);

      return res.status(200).json({
        success: true,
        message: 'Password changed successfully'
      });

    } catch (error) {
      console.error('Change password error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Admin: Add new employee (TL or Executive)
  static async addEmployee(req, res) {
    try {
      const { name, email, role, phone, department, designation } = req.body;

      // Validate required fields
      if (!name || !email || !role) {
        return res.status(400).json({
          success: false,
          message: 'Name, email, and role are required'
        });
      }

      // Validate role
      if (!['TL', 'EXEC'].includes(role)) {
        return res.status(400).json({
          success: false,
          message: 'Role must be either TL (Team Leader) or EXEC (Executive)'
        });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid email address'
        });
      }

      // Check if user already exists
      const [existingUsers] = await db.execute(
        'SELECT id FROM users WHERE email = ? AND deleted_at IS NULL',
        [email]
      );

      if (existingUsers.length > 0) {
        return res.status(409).json({
          success: false,
          message: 'User with this email already exists'
        });
      }

      // Generate UUID for new user
      const userUuid = uuidv4();

      // Create new employee
      const [result] = await db.execute(
        `INSERT INTO users (uuid, name, email, role, mobile, 
         is_active, password_set, created_at, updated_at) 
         VALUES (?, ?, ?, ?, ?, 1, 0, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`,
        [userUuid, name, email, role, phone || null]
      );

      // Log the action (temporarily disabled for debugging)
      // await AuthController.logAction(req.user.userId, 'CREATE_EMPLOYEE', 'user', userUuid, req);

      return res.status(201).json({
        success: true,
        message: `${role} employee added successfully. They will receive instructions to set their password.`,
        data: {
          id: result.insertId,
          uuid: userUuid,
          name,
          email,
          role,
          mobile: phone
        }
      });

    } catch (error) {
      console.error('Add employee error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Admin: Get all employees
  static async getEmployees(req, res) {
    try {
      const [employees] = await db.execute(
        `SELECT id, uuid, name, email, role, mobile, 
         is_active, password_set, created_at, updated_at 
         FROM users 
         WHERE role IN ('TL', 'EXEC') AND deleted_at IS NULL 
         ORDER BY created_at DESC`
      );

      // Transform data for frontend
      const employeeList = employees.map(emp => ({
        id: emp.uuid,
        name: emp.name,
        email: emp.email,
        role: emp.role,
        phone: emp.mobile, // Map mobile to phone for frontend compatibility
        department: null, // Not stored in current schema
        designation: null, // Not stored in current schema
        is_active: emp.is_active,
        has_password: emp.password_set,
        created_at: emp.created_at,
        updated_at: emp.updated_at
      }));

      return res.status(200).json({
        success: true,
        data: employeeList,
        count: employeeList.length
      });

    } catch (error) {
      console.error('Get employees error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }
}

module.exports = AuthController;