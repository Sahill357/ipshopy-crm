const { global, database } = require('../../Config/globle');
const db = require("../../Config/db");
const pool = require("../../Config/db_pool");
const jwt = require("jsonwebtoken");
// Note: Install bcryptjs if not already installed: npm install bcryptjs
const crypto = require("crypto");
const Joi = require("joi");
const { ValidatePassword, ValidateAlphabets } = require("../Helper/ValidationHelper");

// Validation schemas
const registerSchema = Joi.object({
  firstName: Joi.string().min(2).max(50).required(),
  lastName: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  username: Joi.string().alphanum().min(3).max(30).required(),
  password: Joi.string().min(6).pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])')).required(),
  phone: Joi.string().pattern(/^[0-9]{10,15}$/).optional(),
  roleId: Joi.number().integer().required()
});

const loginSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required()
});

// Generate JWT token
const generateToken = (adminData) => {
  return jwt.sign(
    { 
      id: adminData.admin_id, 
      username: adminData.username, 
      role: adminData.role_name,
      roleId: adminData.role_id,
      permissions: adminData.permissions
    },
    process.env.TOKEN_SECRET,
    { expiresIn: process.env.TOKEN_EXPIRES_IN || '24h' }
  );
};

// Generate refresh token
const generateRefreshToken = () => {
  return crypto.randomBytes(40).toString('hex');
};

// Admin Registration (Only for system administrators)
exports.Register = async (req, res) => {
  try {
    const { error, value } = registerSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        success: false, 
        message: 'Validation error', 
        details: error.details[0].message 
      });
    }

    const { firstName, lastName, email, username, password, phone, roleId } = value;

    // Restrict registration to System Admin role only (roleId: 1)
    if (roleId !== 1) {
      return res.status(403).json({ 
        success: false, 
        message: 'Registration is restricted to System Administrators only' 
      });
    }

    // Check if admin already exists
    const checkAdminQuery = "SELECT admin_id FROM admins WHERE email = ? OR username = ?";
    const existingAdmin = await new Promise((resolve, reject) => {
      db.query(checkAdminQuery, [email, username], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    if (existingAdmin.length > 0) {
      return res.status(409).json({ 
        success: false, 
        message: 'Admin with this email or username already exists' 
      });
    }

    // Validate role exists and is System Admin
    const roleQuery = "SELECT role_id, role_name FROM employee_roles WHERE role_id = ? AND role_name = 'System Admin' AND is_active = 1";
    const roleResult = await new Promise((resolve, reject) => {
      db.query(roleQuery, [roleId], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    if (roleResult.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Only System Admin role is allowed for registration' 
      });
    }

    // Hash password
    const saltRounds = 12;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Insert new admin
    const insertQuery = `
      INSERT INTO admins (first_name, last_name, email, username, password_hash, phone, role_id, is_verified) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const result = await new Promise((resolve, reject) => {
      db.query(insertQuery, [firstName, lastName, email, username, passwordHash, phone, roleId, 1], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    // Log admin creation
    const auditQuery = `
      INSERT INTO admin_audit_log (admin_id, action, table_name, record_id, new_values, ip_address, user_agent) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    
    const newValues = JSON.stringify({ firstName, lastName, email, username, roleId });
    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('User-Agent');

    db.query(auditQuery, [result.insertId, 'CREATE', 'admins', result.insertId, newValues, ipAddress, userAgent], (err) => {
      if (err) console.error('Audit log error:', err);
    });

    res.status(201).json({
      success: true,
      message: 'System Administrator registered successfully',
      data: {
        adminId: result.insertId,
        firstName,
        lastName,
        email,
        username,
        role: roleResult[0].role_name
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error during registration' 
    });
  }
};

// Admin Login
exports.Login = async (req, res) => {
  try {
    const { error, value } = loginSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        success: false, 
        message: 'Validation error', 
        details: error.details[0].message 
      });
    }

    const { username, password } = value;
    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('User-Agent');

    // Get admin with role information
    const adminQuery = `
      SELECT a.*, er.role_name, er.permissions, er.role_description
      FROM admins a 
      JOIN employee_roles er ON a.role_id = er.role_id 
      WHERE (a.username = ? OR a.email = ?) AND a.is_active = 1
    `;

    const adminResult = await new Promise((resolve, reject) => {
      db.query(adminQuery, [username, username], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    if (adminResult.length === 0) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }

    const admin = adminResult[0];

    // Check if account is locked
    if (admin.locked_until && new Date() < new Date(admin.locked_until)) {
      return res.status(423).json({ 
        success: false, 
        message: 'Account is temporarily locked. Please try again later.' 
      });
    }

    // Verify password
    const passwordMatch = await bcrypt.compare(password, admin.password_hash);
    
    if (!passwordMatch) {
      // Increment failed attempts
      const failedAttempts = admin.failed_login_attempts + 1;
      let lockUntil = null;
      
      // Lock account after 5 failed attempts for 30 minutes
      if (failedAttempts >= 5) {
        lockUntil = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes
      }

      const updateFailedQuery = `
        UPDATE admins 
        SET failed_login_attempts = ?, locked_until = ? 
        WHERE admin_id = ?
      `;

      db.query(updateFailedQuery, [failedAttempts, lockUntil, admin.admin_id], (err) => {
        if (err) console.error('Update failed attempts error:', err);
      });

      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials',
        attemptsLeft: Math.max(0, 5 - failedAttempts)
      });
    }

    // Generate tokens
    const token = generateToken(admin);
    const refreshToken = generateRefreshToken();

    // Reset failed attempts and update last login
    const updateLoginQuery = `
      UPDATE admins 
      SET failed_login_attempts = 0, locked_until = NULL, last_login = NOW() 
      WHERE admin_id = ?
    `;

    await new Promise((resolve, reject) => {
      db.query(updateLoginQuery, [admin.admin_id], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    // Store session
    const sessionQuery = `
      INSERT INTO admin_sessions (admin_id, token, refresh_token, ip_address, user_agent, expires_at) 
      VALUES (?, ?, ?, ?, ?, DATE_ADD(NOW(), INTERVAL 24 HOUR))
    `;

    await new Promise((resolve, reject) => {
      db.query(sessionQuery, [admin.admin_id, token, refreshToken, ipAddress, userAgent], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    // Log successful login
    const auditQuery = `
      INSERT INTO admin_audit_log (admin_id, action, ip_address, user_agent) 
      VALUES (?, 'LOGIN', ?, ?)
    `;

    db.query(auditQuery, [admin.admin_id, ipAddress, userAgent], (err) => {
      if (err) console.error('Audit log error:', err);
    });

    // Prepare response data
    const responseData = {
      adminId: admin.admin_id,
      firstName: admin.first_name,
      lastName: admin.last_name,
      email: admin.email,
      username: admin.username,
      phone: admin.phone,
      role: admin.role_name,
      roleId: admin.role_id,
      permissions: JSON.parse(admin.permissions || '{}'),
      token: token,
      refreshToken: refreshToken,
      lastLogin: admin.last_login
    };

    res.json({
      success: true,
      message: 'Login successful',
      data: responseData
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error during login' 
    });
  }
};

// Get Employee Roles (for admin registration - System Admin only)
exports.GetRoles = async (req, res) => {
  try {
    // Only return System Admin role for registration
    const rolesQuery = "SELECT role_id, role_name, role_description, permissions FROM employee_roles WHERE role_name = 'System Admin' AND is_active = 1";
    
    const roles = await new Promise((resolve, reject) => {
      db.query(rolesQuery, (err, results) => {
        if (err) {
          console.error('Database error in GetRoles:', err);
          reject(err);
        } else {
          resolve(results);
        }
      });
    });

    const formattedRoles = roles.map(role => ({
      ...role,
      permissions: JSON.parse(role.permissions || '{}')
    }));

    res.json({
      success: true,
      data: formattedRoles
    });

  } catch (error) {
    console.error('Get roles error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching roles',
      error: error.message
    });
  }
};

// Refresh Token
exports.RefreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ 
        success: false, 
        message: 'Refresh token is required' 
      });
    }

    // Find active session with this refresh token
    const sessionQuery = `
      SELECT s.*, a.*, er.role_name, er.permissions 
      FROM admin_sessions s
      JOIN admins a ON s.admin_id = a.admin_id
      JOIN employee_roles er ON a.role_id = er.role_id
      WHERE s.refresh_token = ? AND s.is_active = 1 AND s.expires_at > NOW()
    `;

    const sessionResult = await new Promise((resolve, reject) => {
      db.query(sessionQuery, [refreshToken], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    if (sessionResult.length === 0) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid or expired refresh token' 
      });
    }

    const session = sessionResult[0];

    // Generate new tokens
    const newToken = generateToken(session);
    const newRefreshToken = generateRefreshToken();

    // Update session with new tokens
    const updateSessionQuery = `
      UPDATE admin_sessions 
      SET token = ?, refresh_token = ?, expires_at = DATE_ADD(NOW(), INTERVAL 24 HOUR)
      WHERE session_id = ?
    `;

    await new Promise((resolve, reject) => {
      db.query(updateSessionQuery, [newToken, newRefreshToken, session.session_id], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    res.json({
      success: true,
      data: {
        token: newToken,
        refreshToken: newRefreshToken
      }
    });

  } catch (error) {
    console.error('Refresh token error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error refreshing token' 
    });
  }
};

// Logout
exports.Logout = async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '') || req.headers.token;

    if (token) {
      // Deactivate session
      const logoutQuery = "UPDATE admin_sessions SET is_active = 0 WHERE token = ?";
      
      await new Promise((resolve, reject) => {
        db.query(logoutQuery, [token], (err, results) => {
          if (err) reject(err);
          else resolve(results);
        });
      });

      // Log logout
      if (req.decoded && req.decoded.id) {
        const auditQuery = `
          INSERT INTO admin_audit_log (admin_id, action, ip_address, user_agent) 
          VALUES (?, 'LOGOUT', ?, ?)
        `;

        const ipAddress = req.ip || req.connection.remoteAddress;
        const userAgent = req.get('User-Agent');

        db.query(auditQuery, [req.decoded.id, ipAddress, userAgent], (err) => {
          if (err) console.error('Audit log error:', err);
        });
      }
    }

    res.json({
      success: true,
      message: 'Logged out successfully'
    });

  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error during logout' 
    });
  }
};

// Get Current Admin Profile
exports.GetProfile = async (req, res) => {
  try {
    const adminId = req.decoded.id;

    const profileQuery = `
      SELECT a.admin_id, a.first_name, a.last_name, a.email, a.username, a.phone, 
             a.last_login, a.created_at, er.role_name, er.permissions, er.role_description
      FROM admins a
      JOIN employee_roles er ON a.role_id = er.role_id
      WHERE a.admin_id = ? AND a.is_active = 1
    `;

    const profileResult = await new Promise((resolve, reject) => {
      db.query(profileQuery, [adminId], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    if (profileResult.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Admin profile not found' 
      });
    }

    const profile = profileResult[0];
    profile.permissions = JSON.parse(profile.permissions || '{}');

    res.json({
      success: true,
      data: profile
    });

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching profile' 
    });
  }
};