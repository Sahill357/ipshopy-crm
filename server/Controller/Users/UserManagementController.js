const bcrypt = require('bcryptjs');
const db = require('../../Config/db');
const { v4: uuidv4 } = require('uuid');

class UserManagementController {
  // Create new employee (TL or Executive)
  static async createEmployee(req, res) {
    try {
      const { name, email, mobile, role } = req.body;

      // Validation
      if (!name || !email || !role) {
        return res.status(400).json({
          success: false,
          message: 'Name, email, and role are required'
        });
      }

      if (!['TL', 'EXEC'].includes(role)) {
        return res.status(400).json({
          success: false,
          message: 'Role must be TL (Team Leader) or EXEC (Executive)'
        });
      }

      // Email validation
      const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid email format'
        });
      }

      // Check if email already exists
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

      // Create user with password_set = false
      const [result] = await db.execute(
        'INSERT INTO users (uuid, role, name, email, mobile, password_set, is_active, created_at) VALUES (?, ?, ?, ?, ?, 0, 1, CURRENT_TIMESTAMP)',
        [uuidv4(), role, name, email, mobile || null]
      );

      const userId = result.insertId;

      // Get created user
      const [newUser] = await db.execute(
        'SELECT id, uuid, role, name, email, mobile, password_set, is_active, created_at FROM users WHERE id = ?',
        [userId]
      );

      // Log the action
      await this.logAction(req.user.userId, 'CREATE_EMPLOYEE', 'user', newUser[0].uuid, req);

      return res.status(201).json({
        success: true,
        message: 'Employee created successfully',
        data: {
          user: {
            id: newUser[0].uuid,
            name: newUser[0].name,
            email: newUser[0].email,
            mobile: newUser[0].mobile,
            role: newUser[0].role,
            passwordSet: newUser[0].password_set,
            isActive: newUser[0].is_active,
            createdAt: newUser[0].created_at
          }
        }
      });

    } catch (error) {
      console.error('Create employee error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Get all employees with filters
  static async getEmployees(req, res) {
    try {
      const { role, active, page = 1, limit = 10, search } = req.query;
      const offset = (page - 1) * limit;

      let whereConditions = ['deleted_at IS NULL'];
      let queryParams = [];

      if (role && ['TL', 'EXEC', 'ADMIN'].includes(role)) {
        whereConditions.push('role = ?');
        queryParams.push(role);
      }

      if (active !== undefined) {
        whereConditions.push('is_active = ?');
        queryParams.push(active === 'true' ? 1 : 0);
      }

      if (search) {
        whereConditions.push('(name LIKE ? OR email LIKE ?)');
        queryParams.push(`%${search}%`, `%${search}%`);
      }

      const whereClause = whereConditions.join(' AND ');

      // Get total count
      const [countResult] = await db.execute(
        `SELECT COUNT(*) as total FROM users WHERE ${whereClause}`,
        queryParams
      );
      const totalRecords = countResult[0].total;

      // Get users with pagination
      const [users] = await db.execute(
        `SELECT id, uuid, role, name, email, mobile, password_set, is_active, last_login, created_at, updated_at 
         FROM users 
         WHERE ${whereClause} 
         ORDER BY created_at DESC 
         LIMIT ? OFFSET ?`,
        [...queryParams, parseInt(limit), offset]
      );

      return res.status(200).json({
        success: true,
        data: {
          users: users.map(user => ({
            id: user.uuid,
            name: user.name,
            email: user.email,
            mobile: user.mobile,
            role: user.role,
            passwordSet: user.password_set,
            isActive: user.is_active,
            lastLogin: user.last_login,
            createdAt: user.created_at,
            updatedAt: user.updated_at
          })),
          pagination: {
            currentPage: parseInt(page),
            totalPages: Math.ceil(totalRecords / limit),
            totalRecords: totalRecords,
            limit: parseInt(limit)
          }
        }
      });

    } catch (error) {
      console.error('Get employees error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Update employee
  static async updateEmployee(req, res) {
    try {
      const { userId } = req.params;
      const { name, email, mobile, role, isActive } = req.body;

      // Get current user data
      const [currentUser] = await db.execute(
        'SELECT id, uuid, role as currentRole, email as currentEmail FROM users WHERE uuid = ? AND deleted_at IS NULL',
        [userId]
      );

      if (currentUser.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      const user = currentUser[0];
      let updateFields = [];
      let updateValues = [];

      if (name) {
        updateFields.push('name = ?');
        updateValues.push(name);
      }

      if (email && email !== user.currentEmail) {
        // Check if new email already exists
        const [existingEmail] = await db.execute(
          'SELECT id FROM users WHERE email = ? AND id != ? AND deleted_at IS NULL',
          [email, user.id]
        );

        if (existingEmail.length > 0) {
          return res.status(409).json({
            success: false,
            message: 'Email already exists'
          });
        }

        updateFields.push('email = ?');
        updateValues.push(email);
      }

      if (mobile !== undefined) {
        updateFields.push('mobile = ?');
        updateValues.push(mobile);
      }

      if (role && ['TL', 'EXEC'].includes(role) && role !== user.currentRole) {
        updateFields.push('role = ?');
        updateValues.push(role);

        // If role is changing, clear team assignments
        if (user.currentRole === 'TL') {
          await db.execute('DELETE FROM team_leader_executives WHERE team_leader_id = ?', [user.id]);
        } else if (user.currentRole === 'EXEC') {
          await db.execute('DELETE FROM team_leader_executives WHERE executive_id = ?', [user.id]);
        }
      }

      if (isActive !== undefined) {
        updateFields.push('is_active = ?');
        updateValues.push(isActive ? 1 : 0);
      }

      if (updateFields.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'No fields to update'
        });
      }

      updateFields.push('updated_at = CURRENT_TIMESTAMP');
      updateValues.push(user.id);

      await db.execute(
        `UPDATE users SET ${updateFields.join(', ')} WHERE id = ?`,
        updateValues
      );

      // Get updated user
      const [updatedUser] = await db.execute(
        'SELECT id, uuid, role, name, email, mobile, password_set, is_active, created_at, updated_at FROM users WHERE id = ?',
        [user.id]
      );

      // Log the action
      await this.logAction(req.user.userId, 'UPDATE_EMPLOYEE', 'user', userId, req);

      return res.status(200).json({
        success: true,
        message: 'Employee updated successfully',
        data: {
          user: {
            id: updatedUser[0].uuid,
            name: updatedUser[0].name,
            email: updatedUser[0].email,
            mobile: updatedUser[0].mobile,
            role: updatedUser[0].role,
            passwordSet: updatedUser[0].password_set,
            isActive: updatedUser[0].is_active,
            createdAt: updatedUser[0].created_at,
            updatedAt: updatedUser[0].updated_at
          }
        }
      });

    } catch (error) {
      console.error('Update employee error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Soft delete employee
  static async deleteEmployee(req, res) {
    try {
      const { userId } = req.params;

      const [user] = await db.execute(
        'SELECT id, uuid, name, role FROM users WHERE uuid = ? AND deleted_at IS NULL',
        [userId]
      );

      if (user.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      const userData = user[0];

      // Soft delete user
      await db.execute(
        'UPDATE users SET deleted_at = CURRENT_TIMESTAMP, is_active = 0 WHERE id = ?',
        [userData.id]
      );

      // Remove team assignments
      if (userData.role === 'TL') {
        await db.execute('DELETE FROM team_leader_executives WHERE team_leader_id = ?', [userData.id]);
      } else if (userData.role === 'EXEC') {
        await db.execute('DELETE FROM team_leader_executives WHERE executive_id = ?', [userData.id]);
      }

      // Log the action
      await this.logAction(req.user.userId, 'DELETE_EMPLOYEE', 'user', userId, req);

      return res.status(200).json({
        success: true,
        message: 'Employee deleted successfully'
      });

    } catch (error) {
      console.error('Delete employee error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Restore soft deleted employee
  static async restoreEmployee(req, res) {
    try {
      const { userId } = req.params;

      const [user] = await db.execute(
        'SELECT id, uuid, name FROM users WHERE uuid = ? AND deleted_at IS NOT NULL',
        [userId]
      );

      if (user.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Deleted user not found'
        });
      }

      const userData = user[0];

      await db.execute(
        'UPDATE users SET deleted_at = NULL, is_active = 1 WHERE id = ?',
        [userData.id]
      );

      // Log the action
      await this.logAction(req.user.userId, 'RESTORE_EMPLOYEE', 'user', userId, req);

      return res.status(200).json({
        success: true,
        message: 'Employee restored successfully'
      });

    } catch (error) {
      console.error('Restore employee error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Assign executives to team leader
  static async assignExecutivesToTL(req, res) {
    try {
      const { teamLeaderId, executiveIds } = req.body;

      if (!teamLeaderId || !Array.isArray(executiveIds) || executiveIds.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Team Leader ID and Executive IDs array are required'
        });
      }

      // Validate team leader
      const [teamLeader] = await db.execute(
        'SELECT id, name FROM users WHERE uuid = ? AND role = \"TL\" AND is_active = 1 AND deleted_at IS NULL',
        [teamLeaderId]
      );

      if (teamLeader.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Team Leader not found or inactive'
        });
      }

      const tlId = teamLeader[0].id;

      // Validate executives
      const [executives] = await db.execute(
        `SELECT id, uuid, name FROM users WHERE uuid IN (${executiveIds.map(() => '?').join(',')}) AND role = \"EXEC\" AND is_active = 1 AND deleted_at IS NULL`,
        executiveIds
      );

      if (executives.length !== executiveIds.length) {
        return res.status(400).json({
          success: false,
          message: 'One or more executives not found or inactive'
        });
      }

      // Remove existing assignments for these executives
      const execIds = executives.map(exec => exec.id);
      await db.execute(
        `DELETE FROM team_leader_executives WHERE executive_id IN (${execIds.map(() => '?').join(',')})`,
        execIds
      );

      // Create new assignments
      const assignmentValues = executives.map(exec => [tlId, exec.id, req.user.userId]);
      const placeholders = assignmentValues.map(() => '(?, ?, ?)').join(',');
      const flatValues = assignmentValues.flat();

      await db.execute(
        `INSERT INTO team_leader_executives (team_leader_id, executive_id, assigned_by) VALUES ${placeholders}`,
        flatValues
      );

      // Log the action
      await this.logAction(req.user.userId, 'ASSIGN_EXECUTIVES_TO_TL', 'team_assignment', `${teamLeaderId}:${executiveIds.join(',')}`, req);

      return res.status(200).json({
        success: true,
        message: `Successfully assigned ${executives.length} executives to ${teamLeader[0].name}`,
        data: {
          teamLeader: {
            id: teamLeaderId,
            name: teamLeader[0].name
          },
          assignedExecutives: executives.map(exec => ({
            id: exec.uuid,
            name: exec.name
          }))
        }
      });

    } catch (error) {
      console.error('Assign executives to TL error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Unassign executive from team leader
  static async unassignExecutiveFromTL(req, res) {
    try {
      const { teamLeaderId, executiveId } = req.body;

      if (!teamLeaderId || !executiveId) {
        return res.status(400).json({
          success: false,
          message: 'Team Leader ID and Executive ID are required'
        });
      }

      // Get team leader and executive IDs
      const [teamLeader] = await db.execute(
        'SELECT id FROM users WHERE uuid = ? AND role = \"TL\" AND deleted_at IS NULL',
        [teamLeaderId]
      );

      const [executive] = await db.execute(
        'SELECT id FROM users WHERE uuid = ? AND role = \"EXEC\" AND deleted_at IS NULL',
        [executiveId]
      );

      if (teamLeader.length === 0 || executive.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Team Leader or Executive not found'
        });
      }

      // Remove assignment
      const [result] = await db.execute(
        'DELETE FROM team_leader_executives WHERE team_leader_id = ? AND executive_id = ?',
        [teamLeader[0].id, executive[0].id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Assignment not found'
        });
      }

      // Log the action
      await this.logAction(req.user.userId, 'UNASSIGN_EXECUTIVE_FROM_TL', 'team_assignment', `${teamLeaderId}:${executiveId}`, req);

      return res.status(200).json({
        success: true,
        message: 'Executive unassigned successfully'
      });

    } catch (error) {
      console.error('Unassign executive from TL error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Get team assignments
  static async getTeamAssignments(req, res) {
    try {
      const { teamLeaderId } = req.params;

      let query = `
        SELECT 
          tl.uuid as team_leader_id,
          tl.name as team_leader_name,
          exec.uuid as executive_id,
          exec.name as executive_name,
          exec.email as executive_email,
          tle.assigned_at
        FROM team_leader_executives tle
        JOIN users tl ON tle.team_leader_id = tl.id
        JOIN users exec ON tle.executive_id = exec.id
        WHERE tl.deleted_at IS NULL AND exec.deleted_at IS NULL
      `;
      
      let queryParams = [];
      
      if (teamLeaderId) {
        query += ' AND tl.uuid = ?';
        queryParams.push(teamLeaderId);
      }
      
      query += ' ORDER BY tl.name, exec.name';

      const [assignments] = await db.execute(query, queryParams);

      // Group by team leader
      const teamAssignments = {};
      assignments.forEach(assignment => {
        if (!teamAssignments[assignment.team_leader_id]) {
          teamAssignments[assignment.team_leader_id] = {
            teamLeader: {
              id: assignment.team_leader_id,
              name: assignment.team_leader_name
            },
            executives: []
          };
        }
        
        teamAssignments[assignment.team_leader_id].executives.push({
          id: assignment.executive_id,
          name: assignment.executive_name,
          email: assignment.executive_email,
          assignedAt: assignment.assigned_at
        });
      });

      return res.status(200).json({
        success: true,
        data: {
          teamAssignments: Object.values(teamAssignments)
        }
      });

    } catch (error) {
      console.error('Get team assignments error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Get executives assigned to a specific team leader
  static async getTeamExecutives(req, res) {
    try {
      const { teamLeaderId } = req.params;
      const currentUser = req.user;

      console.log('🔍 getTeamExecutives called with:', {
        paramTeamLeaderId: teamLeaderId,
        currentUser: currentUser,
        requestedBy: `${currentUser.name} (${currentUser.role})`
      });

      // For team leaders, they can only access their own executives
      // For admins, they can access any team leader's executives
      let actualTeamLeaderId = teamLeaderId;
      
      if (currentUser.role === 'TL') {
        // Team leader can only see their own team
        actualTeamLeaderId = currentUser.uuid;
        console.log('🔒 Team Leader requesting own team. Using currentUser.uuid:', actualTeamLeaderId);
      } else if (currentUser.role === 'ADMIN') {
        // Admin can access any team leader's data
        console.log('👑 Admin requesting team data for TL:', actualTeamLeaderId);
      }

      // Validate team leader exists
      const [teamLeader] = await db.execute(
        'SELECT id, uuid, name FROM users WHERE uuid = ? AND role = "TL" AND deleted_at IS NULL',
        [actualTeamLeaderId]
      );

      if (teamLeader.length === 0) {
        console.log('❌ Team Leader not found for UUID:', actualTeamLeaderId);
        return res.status(404).json({
          success: false,
          message: 'Team Leader not found'
        });
      }

      const tlId = teamLeader[0].id;
      console.log('✅ Team Leader found:', { id: tlId, uuid: teamLeader[0].uuid, name: teamLeader[0].name });

      // Try both tables to get executives assigned to this team leader
      // First try team_assignments table (newer)
      let [executives] = await db.execute(
        `SELECT 
          exec.uuid as executiveId,
          exec.name as executiveName,
          exec.email as executiveEmail,
          ta.assigned_date as assignedAt
        FROM team_assignments ta
        JOIN users exec ON ta.executive_id = exec.id
        WHERE ta.team_leader_id = ? AND exec.deleted_at IS NULL AND exec.is_active = 1
        ORDER BY exec.name`,
        [tlId]
      );

      console.log('📊 Executives from team_assignments table:', executives.length);
      if (executives.length > 0) {
        console.log('📊 Sample executive from team_assignments:', executives[0]);
      }

      // If no executives found in team_assignments, try team_leader_executives table (older)
      if (executives.length === 0) {
        console.log('🔄 Trying team_leader_executives table...');
        [executives] = await db.execute(
          `SELECT 
            exec.uuid as executiveId,
            exec.name as executiveName,
            exec.email as executiveEmail,
            tle.assigned_at as assignedAt
          FROM team_leader_executives tle
          JOIN users exec ON tle.executive_id = exec.id
          WHERE tle.team_leader_id = ? AND exec.deleted_at IS NULL AND exec.is_active = 1
          ORDER BY exec.name`,
          [tlId]
        );
        console.log('📊 Executives from team_leader_executives table:', executives.length);
        if (executives.length > 0) {
          console.log('📊 Sample executive from team_leader_executives:', executives[0]);
        }
      }

      // Additional debugging: Check what executives are available in general
      const [allExecs] = await db.execute(
        'SELECT id, uuid, name, role FROM users WHERE role = "EXEC" AND deleted_at IS NULL AND is_active = 1'
      );
      console.log('📊 Total active executives in system:', allExecs.length);
      
      // Check if any assignments exist for this team leader in any table
      const [assignmentCheck1] = await db.execute(
        'SELECT COUNT(*) as count FROM team_assignments WHERE team_leader_id = ?',
        [tlId]
      );
      const [assignmentCheck2] = await db.execute(
        'SELECT COUNT(*) as count FROM team_leader_executives WHERE team_leader_id = ?',
        [tlId]
      );
      console.log('📊 Assignment counts:', {
        team_assignments: assignmentCheck1[0].count,
        team_leader_executives: assignmentCheck2[0].count
      });

      console.log('📤 Final executives result:', {
        count: executives.length,
        executives: executives
      });

      return res.status(200).json({
        success: true,
        data: executives,
        debug: {
          teamLeader: teamLeader[0],
          totalActiveExecutives: allExecs.length,
          assignmentCounts: {
            team_assignments: assignmentCheck1[0].count,
            team_leader_executives: assignmentCheck2[0].count
          }
        }
      });

    } catch (error) {
      console.error('💥 Get team executives error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  // Get employee activity records
  static async getEmployeeRecords(req, res) {
    try {
      const { startDate, endDate, action, page = 1, limit = 10 } = req.query;
      const offset = (page - 1) * limit;

      let whereConditions = ['target_type = \"user\"'];
      let queryParams = [];

      if (startDate) {
        whereConditions.push('DATE(created_at) >= ?');
        queryParams.push(startDate);
      }

      if (endDate) {
        whereConditions.push('DATE(created_at) <= ?');
        queryParams.push(endDate);
      }

      if (action) {
        whereConditions.push('action = ?');
        queryParams.push(action);
      }

      const whereClause = whereConditions.join(' AND ');

      // Get total count
      const [countResult] = await db.execute(
        `SELECT COUNT(*) as total FROM audit_logs WHERE ${whereClause}`,
        queryParams
      );
      const totalRecords = countResult[0].total;

      // Get records with pagination
      const [records] = await db.execute(
        `SELECT 
          al.id,
          al.action,
          al.target_id,
          al.metadata,
          al.created_at,
          u.name as actor_name,
          u.email as actor_email
        FROM audit_logs al
        LEFT JOIN users u ON al.actor_user_id = u.id
        WHERE ${whereClause}
        ORDER BY al.created_at DESC
        LIMIT ? OFFSET ?`,
        [...queryParams, parseInt(limit), offset]
      );

      return res.status(200).json({
        success: true,
        data: {
          records: records.map(record => ({
            id: record.id,
            action: record.action,
            targetId: record.target_id,
            metadata: record.metadata,
            createdAt: record.created_at,
            actor: {
              name: record.actor_name,
              email: record.actor_email
            }
          })),
          pagination: {
            currentPage: parseInt(page),
            totalPages: Math.ceil(totalRecords / limit),
            totalRecords: totalRecords,
            limit: parseInt(limit)
          }
        }
      });

    } catch (error) {
      console.error('Get employee records error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Helper method to log actions
  static async logAction(userId, action, targetType, targetId, req) {
    try {
      const metadata = {
        timestamp: new Date().toISOString(),
        endpoint: req.originalUrl,
        method: req.method,
        body: req.body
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
    }
  }
}

module.exports = UserManagementController;