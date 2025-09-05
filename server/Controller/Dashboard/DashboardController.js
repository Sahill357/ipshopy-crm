const db = require('../../Config/db');

class DashboardController {
  // Admin Dashboard
  static async getAdminDashboard(req, res) {
    try {
      const { from, to } = req.query;
      
      let dateCondition = '';
      let queryParams = [];
      
      if (from || to) {
        if (from && to) {
          dateCondition = 'WHERE DATE(created_at) BETWEEN ? AND ?';
          queryParams.push(from, to);
        } else if (from) {
          dateCondition = 'WHERE DATE(created_at) >= ?';
          queryParams.push(from);
        } else {
          dateCondition = 'WHERE DATE(created_at) <= ?';
          queryParams.push(to);
        }
      }

      // Get overall system stats
      const [systemStats] = await db.execute(
        `SELECT 
          (SELECT COUNT(*) FROM users WHERE role = 'TL' AND is_active = 1 AND deleted_at IS NULL) as active_team_leaders,
          (SELECT COUNT(*) FROM users WHERE role = 'EXEC' AND is_active = 1 AND deleted_at IS NULL) as active_executives,
          (SELECT COUNT(*) FROM users WHERE role = 'ADMIN' AND is_active = 1 AND deleted_at IS NULL) as active_admins,
          (SELECT COUNT(*) FROM users WHERE is_active = 0 OR deleted_at IS NOT NULL) as inactive_users`
      );

      // Get today's activity
      const [todayActivity] = await db.execute(
        `SELECT 
          (SELECT COUNT(*) FROM lead_import_batches WHERE DATE(imported_at) = CURDATE()) as leads_imported_today,
          (SELECT COUNT(*) FROM tasks WHERE DATE(assigned_at) = CURDATE()) as tasks_assigned_today,
          (SELECT COUNT(*) FROM lead_status_logs WHERE DATE(changed_at) = CURDATE()) as leads_processed_today,
          (SELECT COUNT(*) FROM users WHERE DATE(created_at) = CURDATE() AND deleted_at IS NULL) as new_users_today`
      );

      // Get date range activity (if specified)
      let rangeActivity = null;
      if (dateCondition) {
        const [rangeResult] = await db.execute(
          `SELECT 
            (SELECT COUNT(*) FROM lead_import_batches ${dateCondition.replace('created_at', 'imported_at')}) as leads_imported,
            (SELECT COUNT(*) FROM tasks ${dateCondition.replace('created_at', 'assigned_at')}) as tasks_assigned,
            (SELECT COUNT(*) FROM lead_status_logs ${dateCondition.replace('created_at', 'changed_at')}) as leads_processed,
            (SELECT COUNT(*) FROM users ${dateCondition} AND deleted_at IS NULL) as new_users`,
          queryParams.length > 0 ? [...queryParams, ...queryParams, ...queryParams, ...queryParams] : []
        );
        rangeActivity = rangeResult[0];
      }

      // Get team leaders overview
      const [teamLeadersOverview] = await db.execute(
        `SELECT 
          tl.uuid as id,
          tl.name,
          tl.email,
          COALESCE(
            (SELECT COUNT(*) FROM team_assignments WHERE team_leader_id = tl.id),
            (SELECT COUNT(*) FROM team_leader_executives WHERE team_leader_id = tl.id)
          ) as team_size,
          (SELECT COUNT(*) FROM lead_import_batches WHERE team_leader_id = tl.id) as total_imports,
          (SELECT COUNT(*) FROM lead_import_batches WHERE team_leader_id = tl.id AND DATE(imported_at) = CURDATE()) as imports_today,
          (SELECT COUNT(*) FROM tasks t JOIN lead_import_parts lip ON t.part_id = lip.id JOIN lead_import_batches lib ON lip.batch_id = lib.id WHERE lib.team_leader_id = tl.id) as total_tasks_assigned
         FROM users tl
         WHERE tl.role = 'TL' AND tl.is_active = 1 AND tl.deleted_at IS NULL
         ORDER BY tl.name`
      );

      // Get organization status breakdown
      const [statusBreakdown] = await db.execute(
        `SELECT 
          current_status,
          COUNT(*) as count
         FROM leads
         GROUP BY current_status
         ORDER BY count DESC`
      );

      // Get security alerts (failed logins, locked accounts)
      const [securityAlerts] = await db.execute(
        `SELECT 
          (SELECT COUNT(*) FROM users WHERE failed_login_attempts >= 3) as accounts_with_failed_attempts,
          (SELECT COUNT(*) FROM users WHERE locked_until > NOW()) as locked_accounts,
          (SELECT COUNT(*) FROM audit_logs WHERE action = 'LOGIN' AND DATE(created_at) = CURDATE()) as logins_today`
      );

      // Get recent activity
      const [recentActivity] = await db.execute(
        `SELECT 
          al.action,
          al.target_type,
          al.target_id,
          al.created_at,
          u.name as actor_name
         FROM audit_logs al
         LEFT JOIN users u ON al.actor_user_id = u.id
         ORDER BY al.created_at DESC
         LIMIT 10`
      );

      return res.status(200).json({
        success: true,
        data: {
          systemStats: systemStats[0],
          todayActivity: todayActivity[0],
          rangeActivity: rangeActivity,
          teamLeadersOverview: teamLeadersOverview.map(tl => ({
            id: tl.id,
            name: tl.name,
            email: tl.email,
            teamSize: tl.team_size,
            totalImports: tl.total_imports,
            importsToday: tl.imports_today,
            totalTasksAssigned: tl.total_tasks_assigned
          })),
          statusBreakdown: statusBreakdown.map(status => ({
            status: status.current_status,
            count: status.count
          })),
          securityAlerts: securityAlerts[0],
          recentActivity: recentActivity.map(activity => ({
            action: activity.action,
            targetType: activity.target_type,
            targetId: activity.target_id,
            createdAt: activity.created_at,
            actorName: activity.actor_name
          }))
        }
      });

    } catch (error) {
      console.error('Get admin dashboard error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Team Leader Dashboard
  static async getTLDashboard(req, res) {
    try {
      const { from, to } = req.query;
      
      let dateCondition = '';
      let queryParams = [req.user.userId];
      
      if (from || to) {
        if (from && to) {
          dateCondition = ' AND DATE(imported_at) BETWEEN ? AND ?';
          queryParams.push(from, to);
        } else if (from) {
          dateCondition = ' AND DATE(imported_at) >= ?';
          queryParams.push(from);
        } else {
          dateCondition = ' AND DATE(imported_at) <= ?';
          queryParams.push(to);
        }
      }

      // Get lead import stats
      const [importStats] = await db.execute(
        `SELECT 
          COUNT(*) as total_imports,
          SUM(total_rows) as total_leads_imported,
          (SELECT COUNT(*) FROM lead_import_batches WHERE team_leader_id = ? AND DATE(imported_at) = CURDATE()) as imports_today,
          (SELECT SUM(total_rows) FROM lead_import_batches WHERE team_leader_id = ? AND DATE(imported_at) = CURDATE()) as leads_imported_today
         FROM lead_import_batches
         WHERE team_leader_id = ? ${dateCondition}`,
        dateCondition ? [...queryParams, req.user.userId, req.user.userId] : [req.user.userId, req.user.userId, req.user.userId]
      );

      // Get task assignment stats
      const [taskStats] = await db.execute(
        `SELECT 
          COUNT(*) as total_tasks_assigned,
          (SELECT COUNT(*) FROM tasks WHERE assigned_by_tl_id = ? AND DATE(assigned_at) = CURDATE()) as tasks_assigned_today,
          SUM(CASE WHEN t.status = 'PENDING' THEN 1 ELSE 0 END) as pending_tasks,
          SUM(CASE WHEN t.status = 'IN_PROGRESS' THEN 1 ELSE 0 END) as in_progress_tasks,
          SUM(CASE WHEN t.status = 'SUBMITTED' THEN 1 ELSE 0 END) as submitted_tasks,
          SUM(CASE WHEN t.status = 'COMPLETED' THEN 1 ELSE 0 END) as completed_tasks
         FROM tasks t
         WHERE t.assigned_by_tl_id = ?`,
        [req.user.userId, req.user.userId]
      );

      // Get team performance - check both team_assignments and team_leader_executives tables
      let [teamPerformance] = await db.execute(
        `SELECT 
          exec.uuid as executive_id,
          exec.name as executive_name,
          exec.email as executive_email,
          COUNT(t.id) as total_tasks_assigned,
          SUM(CASE WHEN t.status = 'COMPLETED' THEN 1 ELSE 0 END) as completed_tasks,
          (SELECT COUNT(*) FROM lead_status_logs lsl 
           JOIN tasks t2 ON lsl.executive_id = exec.id 
           WHERE t2.assigned_by_tl_id = ? AND DATE(lsl.changed_at) = CURDATE()) as leads_processed_today,
          (SELECT COUNT(*) FROM lead_status_logs lsl 
           JOIN tasks t3 ON lsl.executive_id = exec.id 
           WHERE t3.assigned_by_tl_id = ? AND lsl.new_status = 'INTERESTED' AND DATE(lsl.changed_at) = CURDATE()) as interested_today
         FROM users exec
         JOIN team_assignments ta ON exec.id = ta.executive_id
         LEFT JOIN tasks t ON exec.id = t.assigned_to_exec_id AND t.assigned_by_tl_id = ?
         WHERE ta.team_leader_id = ? AND exec.is_active = 1
         GROUP BY exec.id, exec.name, exec.email
         ORDER BY exec.name`,
        [req.user.userId, req.user.userId, req.user.userId, req.user.userId]
      );

      // If no executives found in team_assignments, try team_leader_executives table
      if (teamPerformance.length === 0) {
        [teamPerformance] = await db.execute(
          `SELECT 
            exec.uuid as executive_id,
            exec.name as executive_name,
            exec.email as executive_email,
            COUNT(t.id) as total_tasks_assigned,
            SUM(CASE WHEN t.status = 'COMPLETED' THEN 1 ELSE 0 END) as completed_tasks,
            (SELECT COUNT(*) FROM lead_status_logs lsl 
             JOIN tasks t2 ON lsl.executive_id = exec.id 
             WHERE t2.assigned_by_tl_id = ? AND DATE(lsl.changed_at) = CURDATE()) as leads_processed_today,
            (SELECT COUNT(*) FROM lead_status_logs lsl 
             JOIN tasks t3 ON lsl.executive_id = exec.id 
             WHERE t3.assigned_by_tl_id = ? AND lsl.new_status = 'INTERESTED' AND DATE(lsl.changed_at) = CURDATE()) as interested_today
           FROM users exec
           JOIN team_leader_executives tle ON exec.id = tle.executive_id
           LEFT JOIN tasks t ON exec.id = t.assigned_to_exec_id AND t.assigned_by_tl_id = ?
           WHERE tle.team_leader_id = ? AND exec.is_active = 1
           GROUP BY exec.id, exec.name, exec.email
           ORDER BY exec.name`,
          [req.user.userId, req.user.userId, req.user.userId, req.user.userId]
        );
      }

      // Get team status breakdown for today
      const [teamStatusBreakdown] = await db.execute(
        `SELECT 
          lsl.new_status,
          COUNT(*) as count
         FROM lead_status_logs lsl
         JOIN tasks t ON lsl.executive_id = t.assigned_to_exec_id
         WHERE t.assigned_by_tl_id = ? AND DATE(lsl.changed_at) = CURDATE()
         GROUP BY lsl.new_status
         ORDER BY count DESC`,
        [req.user.userId]
      );

      // Get recent imports
      const [recentImports] = await db.execute(
        `SELECT 
          uuid,
          original_filename,
          total_rows,
          import_status,
          imported_at,
          (SELECT COUNT(*) FROM lead_import_parts WHERE batch_id = lead_import_batches.id) as parts_count
         FROM lead_import_batches
         WHERE team_leader_id = ?
         ORDER BY imported_at DESC
         LIMIT 5`,
        [req.user.userId]
      );

      return res.status(200).json({
        success: true,
        data: {
          importStats: {
            totalImports: importStats[0].total_imports || 0,
            totalLeadsImported: importStats[0].total_leads_imported || 0,
            importsToday: importStats[0].imports_today || 0,
            leadsImportedToday: importStats[0].leads_imported_today || 0
          },
          taskStats: {
            totalTasksAssigned: taskStats[0].total_tasks_assigned || 0,
            tasksAssignedToday: taskStats[0].tasks_assigned_today || 0,
            pendingTasks: taskStats[0].pending_tasks || 0,
            inProgressTasks: taskStats[0].in_progress_tasks || 0,
            submittedTasks: taskStats[0].submitted_tasks || 0,
            completedTasks: taskStats[0].completed_tasks || 0
          },
          teamPerformance: teamPerformance.map(exec => ({
            executiveId: exec.executive_id,
            name: exec.executive_name,
            email: exec.executive_email,
            totalTasksAssigned: exec.total_tasks_assigned,
            completedTasks: exec.completed_tasks,
            leadsProcessedToday: exec.leads_processed_today,
            interestedToday: exec.interested_today,
            completionRate: exec.total_tasks_assigned > 0 
              ? Math.round((exec.completed_tasks / exec.total_tasks_assigned) * 100)
              : 0
          })),
          teamStatusBreakdown: teamStatusBreakdown.map(status => ({
            status: status.new_status,
            count: status.count
          })),
          recentImports: recentImports.map(batch => ({
            id: batch.uuid,
            filename: batch.original_filename,
            totalRows: batch.total_rows,
            status: batch.import_status,
            importedAt: batch.imported_at,
            partsCount: batch.parts_count
          }))
        }
      });

    } catch (error) {
      console.error('Get TL dashboard error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Executive Dashboard
  static async getExecutiveDashboard(req, res) {
    try {
      const { from, to } = req.query;
      
      let dateCondition = '';
      let queryParams = [req.user.userId];
      
      if (from || to) {
        if (from && to) {
          dateCondition = ' AND DATE(lsl.changed_at) BETWEEN ? AND ?';
          queryParams.push(from, to);
        } else if (from) {
          dateCondition = ' AND DATE(lsl.changed_at) >= ?';
          queryParams.push(from);
        } else {
          dateCondition = ' AND DATE(lsl.changed_at) <= ?';
          queryParams.push(to);
        }
      } else {
        // Default to today if no date range specified
        dateCondition = ' AND DATE(lsl.changed_at) = CURDATE()';
      }

      // Get today's processing stats
      const [todayStats] = await db.execute(
        `SELECT 
          COUNT(*) as leads_processed_today,
          SUM(CASE WHEN new_status = 'INTERESTED' THEN 1 ELSE 0 END) as interested_today,
          SUM(CASE WHEN new_status = 'NOT_INTERESTED' THEN 1 ELSE 0 END) as not_interested_today,
          SUM(CASE WHEN new_status = 'BUSY' THEN 1 ELSE 0 END) as busy_today,
          SUM(CASE WHEN new_status = 'CALL_LATER' THEN 1 ELSE 0 END) as call_later_today,
          SUM(CASE WHEN new_status = 'INVALID' THEN 1 ELSE 0 END) as invalid_today,
          SUM(CASE WHEN new_status = 'DO_NOT_DISTURB' THEN 1 ELSE 0 END) as dnd_today
         FROM lead_status_logs lsl
         WHERE lsl.executive_id = ? ${dateCondition}`,
        queryParams
      );

      // Get overall task and lead stats
      const [overallStats] = await db.execute(
        `SELECT 
          COUNT(DISTINCT t.id) as total_tasks_assigned,
          SUM(CASE WHEN t.status = 'PENDING' THEN 1 ELSE 0 END) as pending_tasks,
          SUM(CASE WHEN t.status = 'IN_PROGRESS' THEN 1 ELSE 0 END) as in_progress_tasks,
          SUM(CASE WHEN t.status = 'SUBMITTED' THEN 1 ELSE 0 END) as submitted_tasks,
          SUM(CASE WHEN t.status = 'COMPLETED' THEN 1 ELSE 0 END) as completed_tasks,
          COUNT(DISTINCT l.id) as total_leads_assigned,
          SUM(CASE WHEN l.current_status != 'UNPROCESSED' THEN 1 ELSE 0 END) as total_leads_processed
         FROM tasks t
         LEFT JOIN leads l ON l.task_id = t.id
         WHERE t.assigned_to_exec_id = ?`,
        [req.user.userId]
      );

      // Get status breakdown for all assigned leads
      const [statusBreakdown] = await db.execute(
        `SELECT 
          l.current_status,
          COUNT(*) as count
         FROM leads l
         JOIN tasks t ON l.task_id = t.id
         WHERE t.assigned_to_exec_id = ?
         GROUP BY l.current_status
         ORDER BY count DESC`,
        [req.user.userId]
      );

      // Get recent tasks
      const [recentTasks] = await db.execute(
        `SELECT 
          t.uuid,
          t.status,
          t.assigned_at,
          t.started_at,
          t.submitted_at,
          lip.total_rows,
          lib.original_filename,
          tl.name as team_leader_name,
          (SELECT COUNT(*) FROM leads WHERE task_id = t.id AND current_status != 'UNPROCESSED') as processed_count
         FROM tasks t
         JOIN lead_import_parts lip ON t.part_id = lip.id
         JOIN lead_import_batches lib ON lip.batch_id = lib.id
         JOIN users tl ON t.assigned_by_tl_id = tl.id
         WHERE t.assigned_to_exec_id = ?
         ORDER BY t.assigned_at DESC
         LIMIT 5`,
        [req.user.userId]
      );

      // Get performance metrics
      const totalAssigned = overallStats[0].total_leads_assigned || 0;
      const totalProcessed = overallStats[0].total_leads_processed || 0;
      const completionRate = totalAssigned > 0 ? Math.round((totalProcessed / totalAssigned) * 100) : 0;

      const interestedRate = totalProcessed > 0 
        ? Math.round(((statusBreakdown.find(s => s.current_status === 'INTERESTED')?.count || 0) / totalProcessed) * 100)
        : 0;

      return res.status(200).json({
        success: true,
        data: {
          todayStats: {
            leadsProcessed: todayStats[0].leads_processed_today || 0,
            interested: todayStats[0].interested_today || 0,
            notInterested: todayStats[0].not_interested_today || 0,
            busy: todayStats[0].busy_today || 0,
            callLater: todayStats[0].call_later_today || 0,
            invalid: todayStats[0].invalid_today || 0,
            doNotDisturb: todayStats[0].dnd_today || 0
          },
          overallStats: {
            totalTasksAssigned: overallStats[0].total_tasks_assigned || 0,
            pendingTasks: overallStats[0].pending_tasks || 0,
            inProgressTasks: overallStats[0].in_progress_tasks || 0,
            submittedTasks: overallStats[0].submitted_tasks || 0,
            completedTasks: overallStats[0].completed_tasks || 0,
            totalLeadsAssigned: totalAssigned,
            totalLeadsProcessed: totalProcessed,
            completionRate: completionRate,
            interestedRate: interestedRate
          },
          statusBreakdown: statusBreakdown.map(status => ({
            status: status.current_status,
            count: status.count,
            percentage: totalAssigned > 0 ? Math.round((status.count / totalAssigned) * 100) : 0
          })),
          recentTasks: recentTasks.map(task => ({
            id: task.uuid,
            status: task.status,
            assignedAt: task.assigned_at,
            startedAt: task.started_at,
            submittedAt: task.submitted_at,
            totalRows: task.total_rows,
            filename: task.original_filename,
            teamLeader: task.team_leader_name,
            processedCount: task.processed_count,
            progress: task.total_rows > 0 ? Math.round((task.processed_count / task.total_rows) * 100) : 0
          }))
        }
      });

    } catch (error) {
      console.error('Get executive dashboard error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Get dashboard stats by role
  static async getDashboardByRole(req, res) {
    try {
      const userRole = req.user.role;

      switch (userRole) {
        case 'ADMIN':
          return await DashboardController.getAdminDashboard(req, res);
        case 'TL':
          return await DashboardController.getTLDashboard(req, res);
        case 'EXEC':
          return await DashboardController.getExecutiveDashboard(req, res);
        default:
          return res.status(403).json({
            success: false,
            message: 'Invalid role for dashboard access'
          });
      }
    } catch (error) {
      console.error('Get dashboard by role error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }
}

module.exports = DashboardController;