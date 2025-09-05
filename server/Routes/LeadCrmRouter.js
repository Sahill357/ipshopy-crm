const express = require('express');
const router = express.Router();
const db = require('../Config/db');

// Import controllers
const AuthController = require('../Controller/Users/AuthController');
const UserManagementController = require('../Controller/Users/UserManagementController');
const LeadImportController = require('../Controller/Leads/LeadImportController');
const LeadProcessingController = require('../Controller/Leads/LeadProcessingController');
const DashboardController = require('../Controller/Dashboard/DashboardController');

// Import additional routes
const teamAssignmentsRouter = require('./teamAssignments');

// Import middleware
const { 
  authenticate, 
  requireRole, 
  requirePermission, 
  adminOnly, 
  teamLeaderOnly, 
  executiveOnly, 
  tlOrAdmin 
} = require('../Middleware/AuthMiddleware');

// ============================================================================
// Authentication Routes (Public)
// ============================================================================

// Email-first authentication
router.post('/auth/check-email', AuthController.checkEmail);
router.post('/auth/set-password', AuthController.setPassword);
router.post('/auth/login', AuthController.login);
router.post('/auth/logout', AuthController.logout);
router.post('/auth/change-password', authenticate, AuthController.changePassword);
router.get('/auth/me', authenticate, AuthController.getCurrentUser);

// ============================================================================
// User Management Routes (Admin Only)
// ============================================================================

// Employee management
router.post('/users', authenticate, adminOnly, UserManagementController.createEmployee);
router.get('/users', authenticate, adminOnly, UserManagementController.getEmployees);
router.put('/users/:userId', authenticate, adminOnly, UserManagementController.updateEmployee);
router.delete('/users/:userId', authenticate, adminOnly, UserManagementController.deleteEmployee);
router.post('/users/:userId/restore', authenticate, adminOnly, UserManagementController.restoreEmployee);

// Admin employee management (New)
router.post('/admin/employees', authenticate, adminOnly, AuthController.addEmployee);
router.get('/admin/employees', authenticate, adminOnly, AuthController.getEmployees);

// Team assignments
router.post('/teams/assign', authenticate, adminOnly, UserManagementController.assignExecutivesToTL);
router.post('/teams/unassign', authenticate, adminOnly, UserManagementController.unassignExecutiveFromTL);
router.get('/teams/:teamLeaderId/executives', authenticate, tlOrAdmin, UserManagementController.getTeamExecutives);
router.get('/teams', authenticate, adminOnly, UserManagementController.getTeamAssignments);

// Debug endpoint for team assignments
router.get('/debug/team-assignments/:teamLeaderId?', authenticate, async (req, res) => {
  try {
    const { teamLeaderId } = req.params;
    const currentUser = req.user;
    
    // Get user info
    const [user] = await db.execute(
      'SELECT id, uuid, name, role FROM users WHERE id = ? AND deleted_at IS NULL',
      [currentUser.userId]
    );
    
    // Get all team leaders
    const [teamLeaders] = await db.execute(
      'SELECT id, uuid, name, email FROM users WHERE role = "TL" AND deleted_at IS NULL'
    );
    
    // Get all executives
    const [executives] = await db.execute(
      'SELECT id, uuid, name, email FROM users WHERE role = "EXEC" AND deleted_at IS NULL'
    );
    
    // Get assignments from team_assignments table
    const [assignments1] = await db.execute(
      'SELECT ta.*, tl.name as tl_name, exec.name as exec_name FROM team_assignments ta LEFT JOIN users tl ON ta.team_leader_id = tl.id LEFT JOIN users exec ON ta.executive_id = exec.id'
    );
    
    // Get assignments from team_leader_executives table
    const [assignments2] = await db.execute(
      'SELECT tle.*, tl.name as tl_name, exec.name as exec_name FROM team_leader_executives tle LEFT JOIN users tl ON tle.team_leader_id = tl.id LEFT JOIN users exec ON tle.executive_id = exec.id'
    );
    
    // If specific team leader requested, get their executives
    let specificExecutives = [];
    if (teamLeaderId) {
      const [tl] = await db.execute(
        'SELECT id, uuid, name FROM users WHERE uuid = ? AND role = "TL"',
        [teamLeaderId]
      );
      
      if (tl.length > 0) {
        const tlId = tl[0].id;
        
        // Check both tables
        const [execs1] = await db.execute(
          'SELECT exec.uuid, exec.name FROM team_assignments ta JOIN users exec ON ta.executive_id = exec.id WHERE ta.team_leader_id = ?',
          [tlId]
        );
        
        const [execs2] = await db.execute(
          'SELECT exec.uuid, exec.name FROM team_leader_executives tle JOIN users exec ON tle.executive_id = exec.id WHERE tle.team_leader_id = ?',
          [tlId]
        );
        
        specificExecutives = {
          from_team_assignments: execs1,
          from_team_leader_executives: execs2
        };
      }
    }
    
    res.json({
      success: true,
      data: {
        currentUser: user[0],
        teamLeaderId: teamLeaderId,
        teamLeaders: teamLeaders,
        executives: executives,
        assignments_from_team_assignments: assignments1,
        assignments_from_team_leader_executives: assignments2,
        specificExecutives: specificExecutives
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Employee records and audit
router.get('/employees/records', authenticate, adminOnly, UserManagementController.getEmployeeRecords);

// ============================================================================
// Lead Import Routes (Team Leader)
// ============================================================================

// CSV import and management
router.post('/leads/import', authenticate, teamLeaderOnly, LeadImportController.uploadMiddleware, LeadImportController.importLeads);
router.post('/leads/split', authenticate, teamLeaderOnly, LeadImportController.splitLeadBatch);
router.post('/leads/assign', authenticate, teamLeaderOnly, LeadImportController.assignPartToExecutive);

// Lead records and statistics
router.get('/leads/records', authenticate, teamLeaderOnly, LeadImportController.getLeadRecords);
router.get('/leads/executive/:executiveId/records', authenticate, teamLeaderOnly, LeadImportController.getExecutiveRecords);

// ============================================================================
// Task Management Routes (Executive)
// ============================================================================

// Task operations
router.get('/tasks/my', authenticate, executiveOnly, LeadProcessingController.getMyTasks);
router.get('/tasks/:taskId', authenticate, executiveOnly, LeadProcessingController.getTaskDetails);
router.post('/tasks/:taskId/submit', authenticate, executiveOnly, LeadProcessingController.submitTask);

// ============================================================================
// Lead Processing Routes (Executive)
// ============================================================================

// Lead status management
router.post('/leads/:leadId/status', authenticate, executiveOnly, LeadProcessingController.updateLeadStatus);
router.post('/leads/bulk-status', authenticate, executiveOnly, LeadProcessingController.bulkUpdateLeadStatuses);

// Executive summary
router.get('/me/summary', authenticate, executiveOnly, LeadProcessingController.getMySummary);

// ============================================================================
// Dashboard Routes (All Roles)
// ============================================================================

// Role-specific dashboards
router.get('/dash/admin', authenticate, adminOnly, DashboardController.getAdminDashboard);
router.get('/dash/tl', authenticate, teamLeaderOnly, DashboardController.getTLDashboard);
router.get('/dash/exec', authenticate, executiveOnly, DashboardController.getExecutiveDashboard);

// Auto-route to appropriate dashboard based on role
router.get('/dashboard', authenticate, DashboardController.getDashboardByRole);

// ============================================================================
// Team Assignment Routes
// ============================================================================

// Mount team assignments routes with authentication middleware
router.use('/team-assignments', authenticate, teamAssignmentsRouter);

// Debug endpoint to test team assignment data
router.get('/debug/team-data', authenticate, async (req, res) => {
  try {
    // Test database connection
    const [users] = await db.execute('SELECT COUNT(*) as count FROM users');
    const [teamLeaders] = await db.execute('SELECT id, name, email, role FROM users WHERE role = "TL" AND deleted_at IS NULL');
    const [executives] = await db.execute('SELECT id, name, email, role FROM users WHERE role = "EXEC" AND deleted_at IS NULL');
    
    // Check current user from request
    const currentUser = req.user;
    
    // Verify if current user exists in database
    let currentUserFromDB = null;
    if (currentUser && currentUser.userId) {
      const [userCheck] = await db.execute('SELECT id, name, email, role, created_at FROM users WHERE id = ? AND deleted_at IS NULL', [currentUser.userId]);
      currentUserFromDB = userCheck.length > 0 ? userCheck[0] : null;
    }
    
    // Check if team_assignments table exists
    const [tables] = await db.execute('SHOW TABLES LIKE "team_assignments"');
    
    res.json({
      success: true,
      debug: {
        totalUsers: users[0].count,
        teamLeaders: teamLeaders,
        executives: executives,
        teamAssignmentsTableExists: tables.length > 0,
        currentUserFromRequest: currentUser,
        currentUserFromDB: currentUserFromDB,
        userIdType: typeof (currentUser?.userId),
        userIdValue: currentUser?.userId
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      stack: error.stack
    });
  }
});

// Employee role-specific routes
router.get('/employees/role/:role', authenticate, async (req, res) => {
  try {
    const { role } = req.params;
    
    if (!['TL', 'EXEC', 'ADMIN'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role specified'
      });
    }

    const query = 'SELECT id, name, email, role FROM users WHERE role = ? AND deleted_at IS NULL ORDER BY name';
    const [employees] = await db.execute(query, [role]);
    
    res.json({
      success: true,
      data: employees
    });
  } catch (error) {
    console.error('Error fetching employees by role:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch employees',
      error: error.message
    });
  }
});

// ============================================================================
// Health Check and Status Routes
// ============================================================================

router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Lead CRM API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// API info
router.get('/info', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      apiName: 'Lead Management CRM',
      version: '1.0.0',
      description: 'Three-level role-based lead management system',
      roles: ['ADMIN', 'TL', 'EXEC'],
      features: [
        'Email-first authentication',
        'Role-based access control',
        'CSV lead import and processing',
        'Task assignment and tracking',
        'Real-time dashboards',
        'Audit logging'
      ]
    }
  });
});

module.exports = router;