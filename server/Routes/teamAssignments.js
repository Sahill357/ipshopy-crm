const express = require('express');
const router = express.Router();
const db = require('../Config/db');

// Get all team assignments
router.get('/', async (req, res) => {
  try {
    const query = `
      SELECT 
        ta.id,
        ta.team_leader_id,
        ta.executive_id,
        ta.assigned_by,
        ta.assigned_date,
        tl.name as team_leader_name,
        tl.email as team_leader_email,
        exec.name as executive_name,
        exec.email as executive_email,
        admin.name as assigned_by_name
      FROM team_assignments ta
      LEFT JOIN users tl ON ta.team_leader_id = tl.id
      LEFT JOIN users exec ON ta.executive_id = exec.id
      LEFT JOIN users admin ON ta.assigned_by = admin.id
      ORDER BY ta.assigned_date DESC
    `;
    
    const [assignments] = await db.execute(query);
    
    res.json({
      success: true,
      data: assignments
    });
  } catch (error) {
    console.error('Error fetching team assignments:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch team assignments',
      error: error.message
    });
  }
});

// Create new team assignments
router.post('/', async (req, res) => {
  try {
    const { teamLeaderId, executiveIds, assignedBy } = req.body;
    
    console.log('=== TEAM ASSIGNMENT DEBUG ===');
    console.log('Request body:', { teamLeaderId, executiveIds, assignedBy });
    console.log('Request user (from middleware):', req.user);
    
    if (!teamLeaderId || !executiveIds || !Array.isArray(executiveIds) || executiveIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Team leader ID and executive IDs are required'
      });
    }

    if (!assignedBy) {
      return res.status(400).json({
        success: false,
        message: 'Assigned by user ID is required'
      });
    }

    // Convert IDs to integers and validate
    const teamLeaderIdInt = parseInt(teamLeaderId);
    const executiveIdsInt = executiveIds.map(id => parseInt(id));
    const assignedByInt = parseInt(assignedBy);
    
    console.log('Converted IDs:', {
      teamLeaderIdInt,
      executiveIdsInt,
      assignedByInt
    });

    // Check if the assigning user exists
    console.log('Checking assigning user with ID:', assignedByInt);
    const [assignerCheck] = await db.execute(
      'SELECT id, role, name, email FROM users WHERE id = ? AND deleted_at IS NULL',
      [assignedByInt]
    );

    console.log('Assigner check result:', assignerCheck);
    
    if (assignerCheck.length === 0) {
      return res.status(400).json({
        success: false,
        message: `Assigning user with ID ${assignedByInt} not found or inactive`,
        debug: {
          searchedId: assignedByInt,
          originalId: assignedBy,
          idType: typeof assignedBy
        }
      });
    }

    const assigner = assignerCheck[0];
    console.log('Assigner found:', assigner);

    // Check if team leader exists and has TL role
    const [tlCheck] = await db.execute(
      'SELECT id, role, name FROM users WHERE id = ? AND role = "TL" AND deleted_at IS NULL',
      [teamLeaderIdInt]
    );

    if (tlCheck.length === 0) {
      return res.status(400).json({
        success: false,
        message: `Team leader with ID ${teamLeaderIdInt} not found or is not a team leader`
      });
    }

    console.log('Team leader found:', tlCheck[0]);

    // Check if executives exist and have EXEC role
    const placeholders = executiveIdsInt.map(() => '?').join(',');
    const [execCheck] = await db.execute(
      `SELECT id, name FROM users WHERE id IN (${placeholders}) AND role = "EXEC" AND deleted_at IS NULL`,
      executiveIdsInt
    );

    if (execCheck.length !== executiveIdsInt.length) {
      const foundIds = execCheck.map(exec => exec.id);
      const missingIds = executiveIdsInt.filter(id => !foundIds.includes(id));
      return res.status(400).json({
        success: false,
        message: `Executive(s) with ID(s) ${missingIds.join(', ')} not found or are not executives`
      });
    }

    console.log('Executives found:', execCheck);

    // Remove any existing assignments for these executives
    if (executiveIdsInt.length > 0) {
      await db.execute(
        `DELETE FROM team_assignments WHERE executive_id IN (${placeholders})`,
        executiveIdsInt
      );
      console.log('Removed existing assignments for executives:', executiveIdsInt);
    }

    // Create new assignments
    const insertQuery = 'INSERT INTO team_assignments (team_leader_id, executive_id, assigned_by, assigned_date) VALUES (?, ?, ?, NOW())';
    
    for (const executiveId of executiveIdsInt) {
      console.log('Creating assignment:', {
        team_leader_id: teamLeaderIdInt,
        executive_id: executiveId,
        assigned_by: assignedByInt
      });
      
      await db.execute(insertQuery, [teamLeaderIdInt, executiveId, assignedByInt]);
    }

    console.log('All assignments created successfully');
    console.log('=== END TEAM ASSIGNMENT DEBUG ===');

    res.json({
      success: true,
      message: 'Team assignments created successfully'
    });
  } catch (error) {
    console.error('Error creating team assignments:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Failed to create team assignments',
      error: error.message,
      details: error.code || 'Unknown error'
    });
  }
});

// Get team members for a specific team leader
router.get('/my-team/:teamLeaderId', async (req, res) => {
  try {
    const { teamLeaderId } = req.params;
    
    // Get team members with their performance stats
    const membersQuery = `
      SELECT 
        u.id,
        u.name,
        u.email,
        u.role,
        ta.assigned_date,
        COUNT(DISTINCT t.id) as total_tasks_assigned,
        COUNT(DISTINCT CASE WHEN t.status = 'COMPLETED' THEN t.id END) as completed_tasks,
        COUNT(DISTINCT l.id) as total_leads_assigned,
        COUNT(DISTINCT CASE WHEN l.current_status IN ('INTERESTED') THEN l.id END) as leads_converted,
        COUNT(DISTINCT CASE WHEN l.current_status != 'UNPROCESSED' THEN l.id END) as leads_processed
      FROM team_assignments ta
      JOIN users u ON ta.executive_id = u.id
      LEFT JOIN tasks t ON u.id = t.assigned_to_exec_id
      LEFT JOIN leads l ON l.task_id = t.id
      WHERE ta.team_leader_id = ? AND u.deleted_at IS NULL
      GROUP BY u.id, u.name, u.email, u.role, ta.assigned_date
      ORDER BY ta.assigned_date DESC
    `;
    
    const [members] = await db.execute(membersQuery, [teamLeaderId]);
    
    // Calculate performance metrics for each member
    const membersWithPerformance = members.map(member => ({
      id: member.id,
      name: member.name,
      email: member.email,
      role: member.role,
      assigned_date: member.assigned_date,
      performance: {
        leadsAssigned: member.total_leads_assigned || 0,
        leadsConverted: member.leads_converted || 0,
        conversionRate: member.total_leads_assigned > 0 
          ? Math.round((member.leads_converted / member.total_leads_assigned) * 100) 
          : 0,
        totalTasks: member.total_tasks_assigned || 0,
        completedTasks: member.completed_tasks || 0,
        taskCompletionRate: member.total_tasks_assigned > 0
          ? Math.round((member.completed_tasks / member.total_tasks_assigned) * 100)
          : 0
      }
    }));
    
    // Calculate overall team stats
    const totalLeads = members.reduce((sum, member) => sum + (member.total_leads_assigned || 0), 0);
    const totalConverted = members.reduce((sum, member) => sum + (member.leads_converted || 0), 0);
    const teamConversionRate = totalLeads > 0 ? Math.round((totalConverted / totalLeads) * 100) : 0;
    
    // Get team stats
    const stats = {
      totalMembers: membersWithPerformance.length,
      activeMembers: membersWithPerformance.length, // Assuming all are active
      totalLeads: totalLeads,
      conversionRate: teamConversionRate,
      monthlyTarget: 100 // This could come from a targets table
    };

    res.json({
      success: true,
      data: {
        members: membersWithPerformance,
        stats
      }
    });
  } catch (error) {
    console.error('Error fetching team members:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch team members',
      error: error.message
    });
  }
});

// Get team info for a specific executive
router.get('/my-team-info/:executiveId', async (req, res) => {
  try {
    const { executiveId } = req.params;
    
    // Get team assignment info
    const teamQuery = `
      SELECT 
        ta.id,
        ta.team_leader_id,
        ta.assigned_date,
        tl.name as team_leader_name,
        tl.email as team_leader_email
      FROM team_assignments ta
      JOIN users tl ON ta.team_leader_id = tl.id
      WHERE ta.executive_id = ? AND tl.deleted_at IS NULL
    `;
    
    const [teamInfo] = await db.execute(teamQuery, [executiveId]);
    
    if (teamInfo.length === 0) {
      return res.json({
        success: true,
        data: {
          teamInfo: null,
          teamLeader: null,
          teamMembers: [],
          myStats: {
            leadsAssigned: 0,
            leadsConverted: 0,
            conversionRate: 0,
            targetProgress: 0
          }
        }
      });
    }

    const assignment = teamInfo[0];
    
    // Get all team members (including the executive themselves)
    const membersQuery = `
      SELECT 
        u.id,
        u.name,
        u.email,
        u.role
      FROM team_assignments ta
      JOIN users u ON ta.executive_id = u.id
      WHERE ta.team_leader_id = ? AND u.deleted_at IS NULL
      ORDER BY u.name
    `;
    
    const [teamMembers] = await db.execute(membersQuery, [assignment.team_leader_id]);
    
    // Get executive's actual stats from database
    const statsQuery = `
      SELECT 
        COUNT(DISTINCT l.id) as total_leads_assigned,
        COUNT(DISTINCT CASE WHEN l.current_status IN ('INTERESTED') THEN l.id END) as leads_converted,
        COUNT(DISTINCT CASE WHEN l.current_status != 'UNPROCESSED' THEN l.id END) as leads_processed,
        COUNT(DISTINCT t.id) as total_tasks_assigned,
        COUNT(DISTINCT CASE WHEN t.status = 'COMPLETED' THEN t.id END) as completed_tasks
      FROM tasks t
      LEFT JOIN leads l ON l.task_id = t.id
      WHERE t.assigned_to_exec_id = ?
    `;
    
    const [statsResult] = await db.execute(statsQuery, [executiveId]);
    const stats = statsResult[0] || {
      total_leads_assigned: 0,
      leads_converted: 0,
      leads_processed: 0,
      total_tasks_assigned: 0,
      completed_tasks: 0
    };
    
    // Calculate rates and progress
    const conversionRate = stats.total_leads_assigned > 0 
      ? Math.round((stats.leads_converted / stats.total_leads_assigned) * 100) 
      : 0;
    
    const taskCompletionRate = stats.total_tasks_assigned > 0
      ? Math.round((stats.completed_tasks / stats.total_tasks_assigned) * 100)
      : 0;
    
    const myStats = {
      leadsAssigned: stats.total_leads_assigned,
      leadsConverted: stats.leads_converted,
      conversionRate: conversionRate,
      targetProgress: taskCompletionRate
    };

    res.json({
      success: true,
      data: {
        teamInfo: assignment,
        teamLeader: {
          name: assignment.team_leader_name,
          email: assignment.team_leader_email
        },
        teamMembers,
        myStats
      }
    });
  } catch (error) {
    console.error('Error fetching team info:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch team info',
      error: error.message
    });
  }
});

// Remove team assignment
router.delete('/:assignmentId', async (req, res) => {
  try {
    const { assignmentId } = req.params;
    
    const [result] = await db.execute(
      'DELETE FROM team_assignments WHERE id = ?',
      [assignmentId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Assignment not found'
      });
    }

    res.json({
      success: true,
      message: 'Assignment removed successfully'
    });
  } catch (error) {
    console.error('Error removing assignment:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to remove assignment',
      error: error.message
    });
  }
});

module.exports = router;