const { global, database } = require('../../Config/globle');
const db = require("../../Config/db");
const pool = require("../../Config/db_pool");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const Joi = require("joi");
const { ValidatePassword, ValidateAlphabets } = require("../Helper/ValidationHelper");

// Validation schemas
const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

// Generate JWT token
const generateToken = (employeeData) => {
  return jwt.sign(
    { 
      id: employeeData.employee_id, 
      email: employeeData.email, 
      role: employeeData.role_name,
      roleId: employeeData.role_id,
      permissions: employeeData.permissions,
      dashboard: employeeData.dashboard_type
    },
    process.env.TOKEN_SECRET,
    { expiresIn: process.env.TOKEN_EXPIRES_IN || '24h' }
  );
};

// Generate refresh token
const generateRefreshToken = () => {
  return crypto.randomBytes(40).toString('hex');
};

// Unified Employee Login with Email/Password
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

    const { email, password } = value;
    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('User-Agent');

    // Get employee with role information from unified table
    const employeeQuery = `
      SELECT 
        e.employee_id, e.employee_code, e.first_name, e.last_name, e.email, 
        e.phone, e.password_hash, e.is_active, e.is_verified, e.last_login,
        e.failed_login_attempts, e.locked_until, e.profile_picture,
        er.role_id, er.role_name, er.permissions, er.role_description,
        JSON_UNQUOTE(JSON_EXTRACT(er.permissions, '$.dashboard')) as dashboard_type
      FROM employees_unified e 
      JOIN employee_roles er ON e.role_id = er.role_id 
      WHERE e.email = ? AND e.is_active = 1
    `;

    const employeeResult = await new Promise((resolve, reject) => {
      db.query(employeeQuery, [email], (err, results) => {
        if (err) {
          console.error('Database error in employee login:', err);
          reject(err);
        } else {
          resolve(results);
        }
      });
    });

    if (employeeResult.length === 0) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid email or password' 
      });
    }

    const employee = employeeResult[0];

    // Check if account is locked
    if (employee.locked_until && new Date() < new Date(employee.locked_until)) {
      return res.status(423).json({ 
        success: false, 
        message: 'Account is temporarily locked. Please try again later.' 
      });
    }

    // Verify password using bcrypt
    const passwordMatch = await bcrypt.compare(password, employee.password_hash);
    
    if (!passwordMatch) {
      // Increment failed attempts
      const failedAttempts = employee.failed_login_attempts + 1;
      let lockUntil = null;
      
      // Lock account after 5 failed attempts for 30 minutes
      if (failedAttempts >= 5) {
        lockUntil = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes
      }

      const updateFailedQuery = `
        UPDATE employees_unified 
        SET failed_login_attempts = ?, locked_until = ? 
        WHERE employee_id = ?
      `;

      db.query(updateFailedQuery, [failedAttempts, lockUntil, employee.employee_id], (err) => {
        if (err) console.error('Update failed attempts error:', err);
      });

      return res.status(401).json({ 
        success: false, 
        message: 'Invalid email or password',
        attemptsLeft: Math.max(0, 5 - failedAttempts)
      });
    }

    // Generate tokens
    const token = generateToken(employee);
    const refreshToken = generateRefreshToken();

    // Reset failed attempts and update last login
    const updateLoginQuery = `
      UPDATE employees_unified 
      SET failed_login_attempts = 0, locked_until = NULL, last_login = NOW() 
      WHERE employee_id = ?
    `;

    await new Promise((resolve, reject) => {
      db.query(updateLoginQuery, [employee.employee_id], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    // Store session
    const sessionQuery = `
      INSERT INTO employee_sessions (employee_id, token, refresh_token, ip_address, user_agent, expires_at) 
      VALUES (?, ?, ?, ?, ?, DATE_ADD(NOW(), INTERVAL 24 HOUR))
    `;

    await new Promise((resolve, reject) => {
      db.query(sessionQuery, [employee.employee_id, token, refreshToken, ipAddress, userAgent], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    // Log successful login
    const auditQuery = `
      INSERT INTO employee_audit_log (employee_id, action, module, ip_address, user_agent) 
      VALUES (?, 'LOGIN', 'AUTH', ?, ?)
    `;

    db.query(auditQuery, [employee.employee_id, ipAddress, userAgent], (err) => {
      if (err) console.error('Audit log error:', err);
    });

    // Parse permissions
    const permissions = JSON.parse(employee.permissions || '{}');
    
    // Prepare response data
    const responseData = {
      employeeId: employee.employee_id,
      employeeCode: employee.employee_code,
      firstName: employee.first_name,
      lastName: employee.last_name,
      fullName: `${employee.first_name} ${employee.last_name}`,
      email: employee.email,
      phone: employee.phone,
      profilePicture: employee.profile_picture,
      role: employee.role_name,
      roleId: employee.role_id,
      permissions: permissions,
      dashboard: employee.dashboard_type || 'employee',
      token: token,
      refreshToken: refreshToken,
      lastLogin: employee.last_login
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

// Legacy Login Support (for migration period only)
exports.LegacyLogin = (req, res) => {
  var { company_user_login_id, company_user_login_password } = req.query;

  try {
    db.query("SELECT * FROM companies__users WHERE company_user_login_id = ? AND company_user_login_password = ?",
      [company_user_login_id, company_user_login_password],
      (err, data) => {
        if (err) {
          res.json({ success: false, message: "Oops Something went Wrong", err: err, });
        } else if (!data.length) {
          return res.json({ success: false, message: "User not found" });
        } else {
          // Generate legacy token
          var token = jwt.sign({ id: data[0].company_user_login_id }, process.env.TOKEN_SECRET,
            {
              expiresIn: process.env.TOKEN_EXPIRES_IN,
            }
          );
          data[0].token = token;
          data[0].isLegacy = true; // Mark as legacy user
          
          if (data.length) {
            return res.json({ success: true, data: data[0] });
          } else {
            return res.json({ success: false, message: "User not found" });
          }
        }
      }
    );
  } catch (error) {
    return res.json({ success: false, message: "Oops an error occurred!" });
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
      SELECT s.*, e.*, er.role_name, er.permissions 
      FROM employee_sessions s
      JOIN employees_unified e ON s.employee_id = e.employee_id
      JOIN employee_roles er ON e.role_id = er.role_id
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
      UPDATE employee_sessions 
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
      const logoutQuery = "UPDATE employee_sessions SET is_active = 0 WHERE token = ?";
      
      await new Promise((resolve, reject) => {
        db.query(logoutQuery, [token], (err, results) => {
          if (err) reject(err);
          else resolve(results);
        });
      });

      // Log logout
      if (req.decoded && req.decoded.id) {
        const auditQuery = `
          INSERT INTO employee_audit_log (employee_id, action, module, ip_address, user_agent) 
          VALUES (?, 'LOGOUT', 'AUTH', ?, ?)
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