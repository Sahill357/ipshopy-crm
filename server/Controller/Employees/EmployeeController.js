const db = require("../../Config/db");
const bcrypt = require("bcryptjs");
const Joi = require("joi");
const crypto = require("crypto");

// Validation schemas
const createEmployeeSchema = Joi.object({
  employeeCode: Joi.string().min(3).max(50).required(),
  firstName: Joi.string().min(2).max(100).required(),
  lastName: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().pattern(/^[0-9]{10,15}$/).optional().allow(''),
  password: Joi.string().min(6).required(),
  roleId: Joi.number().integer().required(),
  departmentId: Joi.number().integer().optional().allow(null),
  designationId: Joi.number().integer().optional().allow(null),
  locationId: Joi.number().integer().optional().allow(null),
  managerId: Joi.number().integer().optional().allow(null),
  joiningDate: Joi.date().optional(),
  employmentType: Joi.string().valid('Full-time', 'Part-time', 'Contract', 'Intern').default('Full-time'),
  salary: Joi.number().precision(2).optional().default(0),
  address: Joi.string().optional().allow('')
});

const updateEmployeeSchema = Joi.object({
  employeeCode: Joi.string().min(3).max(50).optional(),
  firstName: Joi.string().min(2).max(100).optional(),
  lastName: Joi.string().min(2).max(100).optional(),
  email: Joi.string().email().optional(),
  phone: Joi.string().pattern(/^[0-9]{10,15}$/).optional().allow(''),
  roleId: Joi.number().integer().optional(),
  departmentId: Joi.number().integer().optional().allow(null),
  designationId: Joi.number().integer().optional().allow(null),
  locationId: Joi.number().integer().optional().allow(null),
  managerId: Joi.number().integer().optional().allow(null),
  joiningDate: Joi.date().optional(),
  employmentType: Joi.string().valid('Full-time', 'Part-time', 'Contract', 'Intern').optional(),
  salary: Joi.number().precision(2).optional(),
  address: Joi.string().optional().allow(''),
  isActive: Joi.boolean().optional()
});

// Helper function to generate employee code
const generateEmployeeCode = async () => {
  const year = new Date().getFullYear();
  const prefix = `EMP${year}`;
  
  const countQuery = "SELECT COUNT(*) as count FROM employees_unified WHERE employee_code LIKE ?";
  const result = await new Promise((resolve, reject) => {
    db.query(countQuery, [`${prefix}%`], (err, results) => {
      if (err) reject(err);
      else resolve(results[0].count);
    });
  });
  
  const nextNumber = (result + 1).toString().padStart(4, '0');
  return `${prefix}${nextNumber}`;
};

// Create Employee
exports.CreateEmployee = async (req, res) => {
  try {
    const { error, value } = createEmployeeSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        details: error.details[0].message
      });
    }

    const {
      employeeCode, firstName, lastName, email, phone, password,
      roleId, departmentId, designationId, locationId, managerId,
      joiningDate, employmentType, salary, address
    } = value;

    // Check if employee already exists
    const checkEmployeeQuery = "SELECT employee_id FROM employees_unified WHERE email = ? OR employee_code = ?";
    const existingEmployee = await new Promise((resolve, reject) => {
      db.query(checkEmployeeQuery, [email, employeeCode], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    if (existingEmployee.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'Employee with this email or employee code already exists'
      });
    }

    // Validate role exists
    const roleQuery = "SELECT role_id, role_name FROM employee_roles WHERE role_id = ? AND is_active = 1";
    const roleResult = await new Promise((resolve, reject) => {
      db.query(roleQuery, [roleId], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    if (roleResult.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role selected'
      });
    }

    // Hash password
    const saltRounds = 12;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Insert new employee
    const insertQuery = `
      INSERT INTO employees_unified (
        employee_code, first_name, last_name, email, phone, password_hash,
        role_id, department_id, designation_id, location_id, manager_id,
        joining_date, employment_type, salary, address, is_verified, created_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
    `;

    const createdBy = req.decoded?.id || 1; // Default to system admin if not available
    
    const result = await new Promise((resolve, reject) => {
      db.query(insertQuery, [
        employeeCode, firstName, lastName, email, phone, passwordHash,
        roleId, departmentId, designationId, locationId, managerId,
        joiningDate, employmentType, salary, address, createdBy
      ], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    // Log employee creation
    const auditQuery = `
      INSERT INTO employee_audit_log (employee_id, action, module, table_name, record_id, new_values, ip_address, user_agent) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const newValues = JSON.stringify({
      employeeCode, firstName, lastName, email, roleId,
      departmentId, designationId, locationId, managerId
    });
    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('User-Agent');

    db.query(auditQuery, [
      createdBy, 'CREATE_EMPLOYEE', 'EMPLOYEE_MANAGEMENT', 'employees_unified', 
      result.insertId, newValues, ipAddress, userAgent
    ], (err) => {
      if (err) console.error('Audit log error:', err);
    });

    res.status(201).json({
      success: true,
      message: 'Employee created successfully',
      data: {
        employeeId: result.insertId,
        employeeCode,
        firstName,
        lastName,
        email,
        role: roleResult[0].role_name
      }
    });

  } catch (error) {
    console.error('Create employee error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during employee creation'
    });
  }
};

// Get All Employees
exports.GetEmployees = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const roleFilter = req.query.role || '';
    const departmentFilter = req.query.department || '';
    const offset = (page - 1) * limit;

    let whereClause = 'WHERE e.employee_id IS NOT NULL';
    const queryParams = [];

    if (search) {
      whereClause += ' AND (e.first_name LIKE ? OR e.last_name LIKE ? OR e.email LIKE ? OR e.employee_code LIKE ?)';
      const searchPattern = `%${search}%`;
      queryParams.push(searchPattern, searchPattern, searchPattern, searchPattern);
    }

    if (roleFilter) {
      whereClause += ' AND e.role_id = ?';
      queryParams.push(roleFilter);
    }

    if (departmentFilter) {
      whereClause += ' AND e.department_id = ?';
      queryParams.push(departmentFilter);
    }

    // Get employees with pagination
    const employeesQuery = `
      SELECT 
        e.employee_id, e.employee_code, e.first_name, e.last_name,
        CONCAT(e.first_name, ' ', e.last_name) as full_name,
        e.email, e.phone, e.joining_date, e.employment_type,
        e.salary, e.is_active, e.is_verified, e.last_login,
        e.profile_picture, e.created_at,
        er.role_name, er.role_description,
        d.department_title,
        des.designation_title,
        l.location_title,
        CONCAT(m.first_name, ' ', m.last_name) as manager_name
      FROM employees_unified e
      LEFT JOIN employee_roles er ON e.role_id = er.role_id
      LEFT JOIN companies__departments d ON e.department_id = d.department_id
      LEFT JOIN companies__designations des ON e.designation_id = des.designation_id
      LEFT JOIN companies__locations l ON e.location_id = l.location_id
      LEFT JOIN employees_unified m ON e.manager_id = m.employee_id
      ${whereClause}
      ORDER BY e.created_at DESC
      LIMIT ? OFFSET ?
    `;

    queryParams.push(limit, offset);

    const employees = await new Promise((resolve, reject) => {
      db.query(employeesQuery, queryParams, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    // Get total count
    const countQuery = `
      SELECT COUNT(*) as total
      FROM employees_unified e
      ${whereClause.replace('LIMIT ? OFFSET ?', '')}
    `;

    const countParams = queryParams.slice(0, -2); // Remove limit and offset
    const totalResult = await new Promise((resolve, reject) => {
      db.query(countQuery, countParams, (err, results) => {
        if (err) reject(err);
        else resolve(results[0].total);
      });
    });

    res.json({
      success: true,
      data: {
        employees,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalResult / limit),
          totalRecords: totalResult,
          recordsPerPage: limit
        }
      }
    });

  } catch (error) {
    console.error('Get employees error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching employees'
    });
  }
};

// Get Employee by ID
exports.GetEmployee = async (req, res) => {
  try {
    const employeeId = req.params.id;

    const employeeQuery = `
      SELECT * FROM employee_details WHERE employee_id = ?
    `;

    const employee = await new Promise((resolve, reject) => {
      db.query(employeeQuery, [employeeId], (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    // Parse permissions
    if (employee.permissions) {
      employee.permissions = JSON.parse(employee.permissions);
    }

    res.json({
      success: true,
      data: employee
    });

  } catch (error) {
    console.error('Get employee error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching employee'
    });
  }
};

// Update Employee
exports.UpdateEmployee = async (req, res) => {
  try {
    const employeeId = req.params.id;
    const { error, value } = updateEmployeeSchema.validate(req.body);
    
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        details: error.details[0].message
      });
    }

    // Check if employee exists
    const checkEmployeeQuery = "SELECT * FROM employees_unified WHERE employee_id = ?";
    const existingEmployee = await new Promise((resolve, reject) => {
      db.query(checkEmployeeQuery, [employeeId], (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });

    if (!existingEmployee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    // Build update query dynamically
    const updateFields = [];
    const updateValues = [];
    
    Object.keys(value).forEach(key => {
      if (value[key] !== undefined) {
        const dbField = key.replace(/([A-Z])/g, '_$1').toLowerCase();
        updateFields.push(`${dbField} = ?`);
        updateValues.push(value[key]);
      }
    });

    if (updateFields.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update'
      });
    }

    updateFields.push('updated_by = ?', 'updated_at = NOW()');
    updateValues.push(req.decoded?.id || 1, employeeId);

    const updateQuery = `
      UPDATE employees_unified 
      SET ${updateFields.join(', ')}
      WHERE employee_id = ?
    `;

    await new Promise((resolve, reject) => {
      db.query(updateQuery, updateValues, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    // Log employee update
    const auditQuery = `
      INSERT INTO employee_audit_log (employee_id, action, module, table_name, record_id, old_values, new_values, ip_address, user_agent) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const oldValues = JSON.stringify(existingEmployee);
    const newValues = JSON.stringify(value);
    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('User-Agent');

    db.query(auditQuery, [
      req.decoded?.id || 1, 'UPDATE_EMPLOYEE', 'EMPLOYEE_MANAGEMENT', 'employees_unified',
      employeeId, oldValues, newValues, ipAddress, userAgent
    ], (err) => {
      if (err) console.error('Audit log error:', err);
    });

    res.json({
      success: true,
      message: 'Employee updated successfully'
    });

  } catch (error) {
    console.error('Update employee error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during employee update'
    });
  }
};

// Delete Employee (Soft delete)
exports.DeleteEmployee = async (req, res) => {
  try {
    const employeeId = req.params.id;

    // Check if employee exists
    const checkEmployeeQuery = "SELECT * FROM employees_unified WHERE employee_id = ?";
    const existingEmployee = await new Promise((resolve, reject) => {
      db.query(checkEmployeeQuery, [employeeId], (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });

    if (!existingEmployee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    // Soft delete (deactivate)
    const deleteQuery = `
      UPDATE employees_unified 
      SET is_active = 0, updated_by = ?, updated_at = NOW()
      WHERE employee_id = ?
    `;

    await new Promise((resolve, reject) => {
      db.query(deleteQuery, [req.decoded?.id || 1, employeeId], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    // Log employee deletion
    const auditQuery = `
      INSERT INTO employee_audit_log (employee_id, action, module, table_name, record_id, old_values, ip_address, user_agent) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const oldValues = JSON.stringify(existingEmployee);
    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('User-Agent');

    db.query(auditQuery, [
      req.decoded?.id || 1, 'DELETE_EMPLOYEE', 'EMPLOYEE_MANAGEMENT', 'employees_unified',
      employeeId, oldValues, ipAddress, userAgent
    ], (err) => {
      if (err) console.error('Audit log error:', err);
    });

    res.json({
      success: true,
      message: 'Employee deleted successfully'
    });

  } catch (error) {
    console.error('Delete employee error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during employee deletion'
    });
  }
};

// Reset Employee Password
exports.ResetPassword = async (req, res) => {
  try {
    const employeeId = req.params.id;
    const { newPassword } = req.body;

    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long'
      });
    }

    // Check if employee exists
    const checkEmployeeQuery = "SELECT employee_id FROM employees_unified WHERE employee_id = ?";
    const existingEmployee = await new Promise((resolve, reject) => {
      db.query(checkEmployeeQuery, [employeeId], (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });

    if (!existingEmployee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    // Hash new password
    const saltRounds = 12;
    const passwordHash = await bcrypt.hash(newPassword, saltRounds);

    // Update password
    const updateQuery = `
      UPDATE employees_unified 
      SET password_hash = ?, failed_login_attempts = 0, locked_until = NULL, updated_by = ?, updated_at = NOW()
      WHERE employee_id = ?
    `;

    await new Promise((resolve, reject) => {
      db.query(updateQuery, [passwordHash, req.decoded?.id || 1, employeeId], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    // Log password reset
    const auditQuery = `
      INSERT INTO employee_audit_log (employee_id, action, module, table_name, record_id, ip_address, user_agent) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('User-Agent');

    db.query(auditQuery, [
      req.decoded?.id || 1, 'RESET_PASSWORD', 'EMPLOYEE_MANAGEMENT', 'employees_unified',
      employeeId, ipAddress, userAgent
    ], (err) => {
      if (err) console.error('Audit log error:', err);
    });

    res.json({
      success: true,
      message: 'Password reset successfully'
    });

  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during password reset'
    });
  }
};