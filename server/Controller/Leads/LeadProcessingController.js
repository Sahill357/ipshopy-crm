const db = require('../../Config/db');

class LeadProcessingController {
  // Get assigned tasks for executive
  static async getMyTasks(req, res) {
    try {
      const { status, page = 1, limit = 10 } = req.query;
      const offset = (page - 1) * limit;

      let whereConditions = ['t.assigned_to_exec_id = ?'];
      let queryParams = [req.user.userId];

      if (status && ['PENDING', 'IN_PROGRESS', 'SUBMITTED', 'COMPLETED'].includes(status)) {
        whereConditions.push('t.status = ?');
        queryParams.push(status);
      }

      const whereClause = whereConditions.join(' AND ');

      // Get total count
      const [countResult] = await db.execute(
        `SELECT COUNT(*) as total FROM tasks t WHERE ${whereClause}`,
        queryParams
      );
      const totalRecords = countResult[0].total;

      // Get tasks with related data
      const [tasks] = await db.execute(
        `SELECT 
          t.uuid as task_id,
          t.note,
          t.status,
          t.assigned_at,
          t.started_at,
          t.submitted_at,
          lip.uuid as part_id,
          lip.part_index,
          lip.row_start,
          lip.row_end,
          lip.total_rows,
          lib.uuid as batch_id,
          lib.original_filename,
          tl.name as team_leader_name,
          (SELECT COUNT(*) FROM leads WHERE task_id = t.id AND current_status != 'UNPROCESSED') as processed_count
         FROM tasks t
         JOIN lead_import_parts lip ON t.part_id = lip.id
         JOIN lead_import_batches lib ON lip.batch_id = lib.id
         JOIN users tl ON t.assigned_by_tl_id = tl.id
         WHERE ${whereClause}
         ORDER BY t.assigned_at DESC
         LIMIT ? OFFSET ?`,
        [...queryParams, parseInt(limit), offset]
      );

      return res.status(200).json({
        success: true,
        data: {
          tasks: tasks.map(task => ({
            id: task.task_id,
            note: task.note,
            status: task.status,
            assignedAt: task.assigned_at,
            startedAt: task.started_at,
            submittedAt: task.submitted_at,
            part: {
              id: task.part_id,
              index: task.part_index,
              rowStart: task.row_start,
              rowEnd: task.row_end,
              totalRows: task.total_rows
            },
            batch: {
              id: task.batch_id,
              filename: task.original_filename
            },
            teamLeader: task.team_leader_name,
            processedCount: task.processed_count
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
      console.error('Get my tasks error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Get task details with leads
  static async getTaskDetails(req, res) {
    try {
      const { taskId } = req.params;
      const { page = 1, limit = 50, status } = req.query;
      const offset = (page - 1) * limit;

      // Get task info
      const [tasks] = await db.execute(
        `SELECT 
          t.id as internal_id,
          t.uuid,
          t.note,
          t.status,
          t.assigned_at,
          t.started_at,
          t.submitted_at,
          lip.part_index,
          lip.row_start,
          lip.row_end,
          lip.total_rows,
          lib.original_filename,
          tl.name as team_leader_name
         FROM tasks t
         JOIN lead_import_parts lip ON t.part_id = lip.id
         JOIN lead_import_batches lib ON lip.batch_id = lib.id
         JOIN users tl ON t.assigned_by_tl_id = tl.id
         WHERE t.uuid = ? AND t.assigned_to_exec_id = ?`,
        [taskId, req.user.userId]
      );

      if (tasks.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Task not found or not assigned to you'
        });
      }

      const task = tasks[0];

      // Build leads query
      let leadsWhereConditions = ['task_id = ?'];
      let leadsQueryParams = [task.internal_id];

      if (status && ['UNPROCESSED', 'INTERESTED', 'NOT_INTERESTED', 'BUSY', 'CALL_LATER', 'INVALID', 'DO_NOT_DISTURB'].includes(status)) {
        leadsWhereConditions.push('current_status = ?');
        leadsQueryParams.push(status);
      }

      const leadsWhereClause = leadsWhereConditions.join(' AND ');

      // Get total leads count
      const [leadsCountResult] = await db.execute(
        `SELECT COUNT(*) as total FROM leads WHERE ${leadsWhereClause}`,
        leadsQueryParams
      );
      const totalLeads = leadsCountResult[0].total;

      // Get leads with pagination
      const [leads] = await db.execute(
        `SELECT 
          uuid,
          row_index,
          raw_payload,
          primary_name,
          primary_email,
          primary_phone,
          company_name,
          current_status,
          updated_at
         FROM leads
         WHERE ${leadsWhereClause}
         ORDER BY row_index ASC
         LIMIT ? OFFSET ?`,
        [...leadsQueryParams, parseInt(limit), offset]
      );

      // Get status summary
      const [statusSummary] = await db.execute(
        `SELECT 
          current_status,
          COUNT(*) as count
         FROM leads
         WHERE task_id = ?
         GROUP BY current_status`,
        [task.internal_id]
      );

      return res.status(200).json({
        success: true,
        data: {
          task: {
            id: task.uuid,
            note: task.note,
            status: task.status,
            assignedAt: task.assigned_at,
            startedAt: task.started_at,
            submittedAt: task.submitted_at,
            part: {
              index: task.part_index,
              rowStart: task.row_start,
              rowEnd: task.row_end,
              totalRows: task.total_rows
            },
            filename: task.original_filename,
            teamLeader: task.team_leader_name
          },
          leads: leads.map(lead => ({
            id: lead.uuid,
            rowIndex: lead.row_index,
            rawData: JSON.parse(lead.raw_payload),
            primaryName: lead.primary_name,
            primaryEmail: lead.primary_email,
            primaryPhone: lead.primary_phone,
            companyName: lead.company_name,
            currentStatus: lead.current_status,
            updatedAt: lead.updated_at
          })),
          statusSummary: statusSummary.map(status => ({
            status: status.current_status,
            count: status.count
          })),
          pagination: {
            currentPage: parseInt(page),
            totalPages: Math.ceil(totalLeads / limit),
            totalRecords: totalLeads,
            limit: parseInt(limit)
          }
        }
      });

    } catch (error) {
      console.error('Get task details error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Update lead status
  static async updateLeadStatus(req, res) {
    try {
      const { leadId } = req.params;
      const { status, comment } = req.body;

      if (!status) {
        return res.status(400).json({
          success: false,
          message: 'Status is required'
        });
      }

      const validStatuses = ['INTERESTED', 'NOT_INTERESTED', 'BUSY', 'CALL_LATER', 'INVALID', 'DO_NOT_DISTURB'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid status. Valid statuses: ' + validStatuses.join(', ')
        });
      }

      // Get lead and verify it's assigned to this executive
      const [leads] = await db.execute(
        `SELECT 
          l.id,
          l.uuid,
          l.current_status,
          t.assigned_to_exec_id,
          t.id as task_id,
          t.status as task_status
         FROM leads l
         JOIN tasks t ON l.task_id = t.id
         WHERE l.uuid = ? AND t.assigned_to_exec_id = ?`,
        [leadId, req.user.userId]
      );

      if (leads.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Lead not found or not assigned to you'
        });
      }

      const lead = leads[0];
      const oldStatus = lead.current_status;

      // Update lead status
      await db.execute(
        'UPDATE leads SET current_status = ?, last_updated_by = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [status, req.user.userId, lead.id]
      );

      // Insert status log
      await db.execute(
        'INSERT INTO lead_status_logs (lead_id, executive_id, old_status, new_status, comment, changed_at) VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)',
        [lead.id, req.user.userId, oldStatus, status, comment || null]
      );

      // Update task status to IN_PROGRESS if it's still PENDING
      if (lead.task_status === 'PENDING') {
        await db.execute(
          'UPDATE tasks SET status = \"IN_PROGRESS\", started_at = CURRENT_TIMESTAMP WHERE id = ?',
          [lead.task_id]
        );
      }

      // Log the action
      await this.logAction(req.user.userId, 'UPDATE_LEAD_STATUS', 'lead', leadId, req);

      return res.status(200).json({
        success: true,
        message: 'Lead status updated successfully',
        data: {
          leadId: leadId,
          oldStatus: oldStatus,
          newStatus: status,
          comment: comment
        }
      });

    } catch (error) {
      console.error('Update lead status error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Bulk update lead statuses
  static async bulkUpdateLeadStatuses(req, res) {
    try {
      const { updates } = req.body;

      if (!Array.isArray(updates) || updates.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Updates array is required'
        });
      }

      const validStatuses = ['INTERESTED', 'NOT_INTERESTED', 'BUSY', 'CALL_LATER', 'INVALID', 'DO_NOT_DISTURB'];
      
      // Validate all updates
      for (const update of updates) {
        if (!update.leadId || !update.status) {
          return res.status(400).json({
            success: false,
            message: 'Each update must have leadId and status'
          });
        }
        
        if (!validStatuses.includes(update.status)) {
          return res.status(400).json({
            success: false,
            message: `Invalid status: ${update.status}. Valid statuses: ${validStatuses.join(', ')}`
          });
        }
      }

      const leadIds = updates.map(u => u.leadId);

      // Get all leads and verify they're assigned to this executive
      const [leads] = await db.execute(
        `SELECT 
          l.id,
          l.uuid,
          l.current_status,
          t.assigned_to_exec_id,
          t.id as task_id,
          t.status as task_status
         FROM leads l
         JOIN tasks t ON l.task_id = t.id
         WHERE l.uuid IN (${leadIds.map(() => '?').join(',')}) AND t.assigned_to_exec_id = ?`,
        [...leadIds, req.user.userId]
      );

      if (leads.length !== updates.length) {
        return res.status(400).json({
          success: false,
          message: 'One or more leads not found or not assigned to you'
        });
      }

      // Create a map for quick lookup
      const leadMap = new Map(leads.map(lead => [lead.uuid, lead]));
      const updateMap = new Map(updates.map(update => [update.leadId, update]));

      const results = [];
      const taskIds = new Set();

      // Process each update
      for (const lead of leads) {
        const update = updateMap.get(lead.uuid);
        const oldStatus = lead.current_status;
        const newStatus = update.status;
        const comment = update.comment;

        // Update lead status
        await db.execute(
          'UPDATE leads SET current_status = ?, last_updated_by = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
          [newStatus, req.user.userId, lead.id]
        );

        // Insert status log
        await db.execute(
          'INSERT INTO lead_status_logs (lead_id, executive_id, old_status, new_status, comment, changed_at) VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)',
          [lead.id, req.user.userId, oldStatus, newStatus, comment || null]
        );

        taskIds.add(lead.task_id);
        
        results.push({
          leadId: lead.uuid,
          oldStatus: oldStatus,
          newStatus: newStatus,
          success: true
        });
      }

      // Update task statuses to IN_PROGRESS if they're still PENDING
      for (const taskId of taskIds) {
        await db.execute(
          'UPDATE tasks SET status = \"IN_PROGRESS\", started_at = CURRENT_TIMESTAMP WHERE id = ? AND status = \"PENDING\"',
          [taskId]
        );
      }

      // Log the action
      await this.logAction(req.user.userId, 'BULK_UPDATE_LEAD_STATUS', 'lead', `${updates.length}_leads`, req);

      return res.status(200).json({
        success: true,
        message: `Successfully updated ${results.length} lead statuses`,
        data: {
          results: results,
          totalUpdated: results.length
        }
      });

    } catch (error) {
      console.error('Bulk update lead statuses error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Submit task (mark as completed)
  static async submitTask(req, res) {
    try {
      const { taskId } = req.params;
      const { note } = req.body;

      // Get task and verify it's assigned to this executive
      const [tasks] = await db.execute(
        `SELECT 
          t.id,
          t.uuid,
          t.status,
          (SELECT COUNT(*) FROM leads WHERE task_id = t.id) as total_leads,
          (SELECT COUNT(*) FROM leads WHERE task_id = t.id AND current_status = 'UNPROCESSED') as unprocessed_leads
         FROM tasks t
         WHERE t.uuid = ? AND t.assigned_to_exec_id = ?`,
        [taskId, req.user.userId]
      );

      if (tasks.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Task not found or not assigned to you'
        });
      }

      const task = tasks[0];

      if (task.status === 'SUBMITTED' || task.status === 'COMPLETED') {
        return res.status(400).json({
          success: false,
          message: 'Task is already submitted or completed'
        });
      }

      // Check if all leads are processed
      if (task.unprocessed_leads > 0) {
        return res.status(400).json({
          success: false,
          message: `Cannot submit task. ${task.unprocessed_leads} leads are still unprocessed.`
        });
      }

      // Update task status
      await db.execute(
        'UPDATE tasks SET status = \"SUBMITTED\", submitted_at = CURRENT_TIMESTAMP WHERE id = ?',
        [task.id]
      );

      // Log the action
      await this.logAction(req.user.userId, 'SUBMIT_TASK', 'task', taskId, req);

      return res.status(200).json({
        success: true,
        message: 'Task submitted successfully',
        data: {
          taskId: taskId,
          totalLeads: task.total_leads,
          status: 'SUBMITTED'
        }
      });

    } catch (error) {
      console.error('Submit task error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Get my summary/dashboard data
  static async getMySummary(req, res) {
    try {
      const { from, to } = req.query;
      
      let dateCondition = '';
      let queryParams = [req.user.userId];
      
      if (from || to) {
        dateCondition = ' AND ';
        if (from && to) {
          dateCondition += 'DATE(lsl.changed_at) BETWEEN ? AND ?';
          queryParams.push(from, to);
        } else if (from) {
          dateCondition += 'DATE(lsl.changed_at) >= ?';
          queryParams.push(from);
        } else {
          dateCondition += 'DATE(lsl.changed_at) <= ?';
          queryParams.push(to);
        }
      } else {
        // Default to today if no date range specified
        dateCondition += 'DATE(lsl.changed_at) = CURDATE()';
      }

      // Get today's processing summary
      const [todaySummary] = await db.execute(
        `SELECT 
          COUNT(*) as leads_processed_today,
          SUM(CASE WHEN lsl.new_status = 'INTERESTED' THEN 1 ELSE 0 END) as interested_today,
          SUM(CASE WHEN lsl.new_status = 'NOT_INTERESTED' THEN 1 ELSE 0 END) as not_interested_today,
          SUM(CASE WHEN lsl.new_status = 'BUSY' THEN 1 ELSE 0 END) as busy_today,
          SUM(CASE WHEN lsl.new_status = 'CALL_LATER' THEN 1 ELSE 0 END) as call_later_today
         FROM lead_status_logs lsl
         WHERE lsl.executive_id = ? ${dateCondition}`,
        queryParams
      );

      // Get overall task summary
      const [taskSummary] = await db.execute(
        `SELECT 
          COUNT(*) as total_tasks,
          SUM(CASE WHEN status = 'PENDING' THEN 1 ELSE 0 END) as pending_tasks,
          SUM(CASE WHEN status = 'IN_PROGRESS' THEN 1 ELSE 0 END) as in_progress_tasks,
          SUM(CASE WHEN status = 'SUBMITTED' THEN 1 ELSE 0 END) as submitted_tasks,
          SUM(CASE WHEN status = 'COMPLETED' THEN 1 ELSE 0 END) as completed_tasks
         FROM tasks
         WHERE assigned_to_exec_id = ?`,
        [req.user.userId]
      );

      // Get total leads assigned vs completed
      const [leadsSummary] = await db.execute(
        `SELECT 
          COUNT(*) as total_assigned,
          SUM(CASE WHEN current_status != 'UNPROCESSED' THEN 1 ELSE 0 END) as total_processed
         FROM leads l
         JOIN tasks t ON l.task_id = t.id
         WHERE t.assigned_to_exec_id = ?`,
        [req.user.userId]
      );

      return res.status(200).json({
        success: true,
        data: {
          todayProcessing: {
            leadsProcessed: todaySummary[0].leads_processed_today || 0,
            interested: todaySummary[0].interested_today || 0,
            notInterested: todaySummary[0].not_interested_today || 0,
            busy: todaySummary[0].busy_today || 0,
            callLater: todaySummary[0].call_later_today || 0
          },
          tasks: {
            total: taskSummary[0].total_tasks || 0,
            pending: taskSummary[0].pending_tasks || 0,
            inProgress: taskSummary[0].in_progress_tasks || 0,
            submitted: taskSummary[0].submitted_tasks || 0,
            completed: taskSummary[0].completed_tasks || 0
          },
          leads: {
            totalAssigned: leadsSummary[0].total_assigned || 0,
            totalProcessed: leadsSummary[0].total_processed || 0,
            completionRate: leadsSummary[0].total_assigned > 0 
              ? Math.round((leadsSummary[0].total_processed / leadsSummary[0].total_assigned) * 100)
              : 0
          }
        }
      });

    } catch (error) {
      console.error('Get my summary error:', error);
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

module.exports = LeadProcessingController;