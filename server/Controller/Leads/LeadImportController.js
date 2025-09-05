const db = require('../../Config/db');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { parse: csvParse } = require('csv-parse');
const csvStringify = require('csv-stringify');
const { v4: uuidv4 } = require('uuid');
const XLSX = require('xlsx');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../../uploads/leads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `lead-import-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedMimeTypes = [
      'text/csv',
      'application/csv',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel.sheet.macroEnabled.12',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.template',
      'application/vnd.ms-excel.template.macroEnabled.12'
    ];
    const allowedExtensions = ['.csv', '.xls', '.xlsx', '.xlsm', '.xltx', '.xltm'];
    
    const hasValidMimeType = allowedMimeTypes.includes(file.mimetype);
    const hasValidExtension = allowedExtensions.some(ext => file.originalname.toLowerCase().endsWith(ext));
    
    if (hasValidMimeType || hasValidExtension) {
      cb(null, true);
    } else {
      cb(new Error('Only CSV, XLS, XLSX, XLSM, XLTX, and XLTM files are allowed'), false);
    }
  }
});

class LeadImportController {
  // Upload middleware
  static uploadMiddleware = upload.single('leadFile');

  // Helper method to parse different file formats
  static async parseFile(filePath, originalFilename) {
    const fileExtension = path.extname(originalFilename).toLowerCase();
    let leads = [];
    let headers = [];

    if (fileExtension === '.csv') {
      // Parse CSV file
      return new Promise((resolve, reject) => {
        fs.createReadStream(filePath)
          .pipe(csvParse({
            columns: true,
            skip_empty_lines: true,
            trim: true
          }))
          .on('headers', (headerList) => {
            headers = headerList;
          })
          .on('data', (row) => {
            leads.push(row);
          })
          .on('end', () => {
            resolve({ leads, headers });
          })
          .on('error', (error) => {
            reject(error);
          });
      });
    } else if (fileExtension === '.xlsx' || fileExtension === '.xls' || fileExtension === '.xlsm' || fileExtension === '.xltx' || fileExtension === '.xltm') {
      // Parse Excel file
      try {
        const workbook = XLSX.readFile(filePath);
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        
        // Convert to JSON with header as first row
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        
        if (jsonData.length === 0) {
          throw new Error('Excel file is empty');
        }
        
        // First row as headers
        headers = jsonData[0].map(header => String(header || '').trim()).filter(Boolean);
        
        // Rest as data rows
        for (let i = 1; i < jsonData.length; i++) {
          const row = jsonData[i];
          if (row && row.some(cell => cell !== null && cell !== undefined && cell !== '')) {
            const leadObject = {};
            headers.forEach((header, index) => {
              leadObject[header] = row[index] !== null && row[index] !== undefined ? String(row[index]).trim() : '';
            });
            leads.push(leadObject);
          }
        }
        
        return { leads, headers };
      } catch (error) {
        throw new Error(`Failed to parse Excel file: ${error.message}`);
      }
    } else {
      throw new Error('Unsupported file format');
    }
  }

  // Import leads (CSV, XLS, XLSX)
  static async importLeads(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'No file uploaded. Please upload a CSV, XLS, XLSX, XLSM, XLTX, or XLTM file.'
        });
      }

      const filePath = req.file.path;
      const originalFilename = req.file.originalname;
      
      // Parse file using the parseFile helper method to support all formats
      let leads = [];
      let headers = [];
      let batchId = null;

      try {
        const parseResult = await LeadImportController.parseFile(filePath, originalFilename);
        leads = parseResult.leads;
        headers = parseResult.headers;

        if (leads.length === 0) {
          fs.unlinkSync(filePath); // Clean up file
          return res.status(400).json({
            success: false,
            message: 'File is empty or has no valid data rows'
          });
        }

              // Create batch record
              const batchUuid = uuidv4();
              const [batchResult] = await db.execute(
                'INSERT INTO lead_import_batches (uuid, team_leader_id, original_filename, file_path, total_rows, header_mapping, import_status, imported_at) VALUES (?, ?, ?, ?, ?, ?, \"PROCESSING\", CURRENT_TIMESTAMP)',
                [
                  batchUuid,
                  req.user.userId,
                  originalFilename,
                  filePath,
                  leads.length,
                  JSON.stringify({ headers, sample: leads.slice(0, 3) })
                ]
              );

              batchId = batchResult.insertId; // Assign to outer scope variable

              // Insert leads into database
              const leadInsertPromises = leads.map((lead, index) => {
                const primaryName = LeadImportController.extractPrimaryName(lead, headers);
                const primaryEmail = LeadImportController.extractPrimaryEmail(lead, headers);
                const primaryPhone = LeadImportController.extractPrimaryPhone(lead, headers);
                const companyName = LeadImportController.extractCompanyName(lead, headers);

                return db.execute(
                  'INSERT INTO leads (uuid, batch_id, row_index, raw_payload, primary_name, primary_email, primary_phone, company_name, current_status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, \"UNPROCESSED\", CURRENT_TIMESTAMP)',
                  [
                    uuidv4(),
                    batchId,
                    index + 1,
                    JSON.stringify(lead),
                    primaryName,
                    primaryEmail,
                    primaryPhone,
                    companyName
                  ]
                );
              });

              await Promise.all(leadInsertPromises);

              // Update batch status to completed
              await db.execute(
                'UPDATE lead_import_batches SET import_status = \"COMPLETED\" WHERE id = ?',
                [batchId]
              );

              // Log the action
              await LeadImportController.logAction(req.user.userId, 'IMPORT_LEADS', 'batch', batchUuid, req);

              return res.status(201).json({
                success: true,
                message: 'Leads imported successfully',
                data: {
                  batch: {
                    id: batchUuid,
                    filename: originalFilename,
                    totalRows: leads.length,
                    headers: headers,
                    sampleData: leads.slice(0, 3)
                  }
                }
              });

            } catch (error) {
              // Update batch status to failed
              if (batchId) {
                await db.execute(
                  'UPDATE lead_import_batches SET import_status = \"FAILED\", error_message = ? WHERE id = ?',
                  [error.message, batchId]
                );
              }
              
              fs.unlinkSync(filePath); // Clean up file
              throw error;
            }

    } catch (error) {
      console.error('Import leads error:', error);
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path); // Clean up file
      }
      return res.status(500).json({
        success: false,
        message: 'Internal server error during import'
      });
    }
  }

  // Split lead batch into parts
  static async splitLeadBatch(req, res) {
    try {
      const { batchId, parts } = req.body;

      if (!batchId || !parts || parts < 2) {
        return res.status(400).json({
          success: false,
          message: 'Batch ID and parts (minimum 2) are required'
        });
      }

      // Get batch info
      const [batches] = await db.execute(
        'SELECT id, uuid, total_rows, team_leader_id FROM lead_import_batches WHERE uuid = ? AND team_leader_id = ?',
        [batchId, req.user.userId]
      );

      if (batches.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Batch not found or not owned by you'
        });
      }

      const batch = batches[0];
      const totalRows = batch.total_rows;

      if (parts > totalRows) {
        return res.status(400).json({
          success: false,
          message: 'Cannot split into more parts than total rows'
        });
      }

      // Check if already split
      const [existingParts] = await db.execute(
        'SELECT COUNT(*) as count FROM lead_import_parts WHERE batch_id = ?',
        [batch.id]
      );

      if (existingParts[0].count > 0) {
        return res.status(400).json({
          success: false,
          message: 'Batch already split into parts'
        });
      }

      // Calculate split ranges
      const baseSize = Math.floor(totalRows / parts);
      const remainder = totalRows % parts;
      const splitRanges = [];

      let currentStart = 1;
      for (let i = 0; i < parts; i++) {
        const partSize = baseSize + (i < remainder ? 1 : 0);
        const currentEnd = currentStart + partSize - 1;
        
        splitRanges.push({
          partIndex: i + 1,
          rowStart: currentStart,
          rowEnd: currentEnd,
          totalRows: partSize
        });
        
        currentStart = currentEnd + 1;
      }

      // Insert split parts
      const partInsertPromises = splitRanges.map(range => {
        return db.execute(
          'INSERT INTO lead_import_parts (uuid, batch_id, part_index, row_start, row_end, total_rows, created_at) VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)',
          [
            uuidv4(),
            batch.id,
            range.partIndex,
            range.rowStart,
            range.rowEnd,
            range.totalRows
          ]
        );
      });

      const partResults = await Promise.all(partInsertPromises);

      // Update leads with part_id
      const updatePromises = splitRanges.map((range, index) => {
        const partId = partResults[index][0].insertId;
        return db.execute(
          'UPDATE leads SET part_id = ? WHERE batch_id = ? AND row_index >= ? AND row_index <= ?',
          [partId, batch.id, range.rowStart, range.rowEnd]
        );
      });

      await Promise.all(updatePromises);

      // Get created parts with UUIDs
      const [createdParts] = await db.execute(
        'SELECT uuid, part_index, row_start, row_end, total_rows FROM lead_import_parts WHERE batch_id = ? ORDER BY part_index',
        [batch.id]
      );

      // Log the action
      await LeadImportController.logAction(req.user.userId, 'SPLIT_BATCH', 'batch', batchId, req);

      return res.status(200).json({
        success: true,
        message: `Batch split into ${parts} parts successfully`,
        data: {
          batchId: batchId,
          totalRows: totalRows,
          parts: createdParts.map(part => ({
            id: part.uuid,
            partIndex: part.part_index,
            rowStart: part.row_start,
            rowEnd: part.row_end,
            totalRows: part.total_rows
          }))
        }
      });

    } catch (error) {
      console.error('Split lead batch error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Assign part to executive
  static async assignPartToExecutive(req, res) {
    try {
      const { partId, executiveId, note } = req.body;

      if (!partId || !executiveId) {
        return res.status(400).json({
          success: false,
          message: 'Part ID and Executive ID are required'
        });
      }

      // Verify part exists and belongs to TL's batch
      const [parts] = await db.execute(
        `SELECT lip.id, lip.uuid, lip.total_rows, lib.team_leader_id, lib.uuid as batch_uuid
         FROM lead_import_parts lip
         JOIN lead_import_batches lib ON lip.batch_id = lib.id
         WHERE lip.uuid = ? AND lib.team_leader_id = ?`,
        [partId, req.user.userId]
      );

      if (parts.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Part not found or not accessible'
        });
      }

      const part = parts[0];

      // Verify executive exists and is assigned to this TL
      // Check both team_assignments and team_leader_executives tables
      let [executives] = await db.execute(
        `SELECT u.id, u.uuid, u.name
         FROM users u
         JOIN team_assignments ta ON u.id = ta.executive_id
         WHERE u.uuid = ? AND ta.team_leader_id = ? AND u.role = 'EXEC' AND u.is_active = 1`,
        [executiveId, req.user.userId]
      );

      // If not found in team_assignments, try team_leader_executives table
      if (executives.length === 0) {
        [executives] = await db.execute(
          `SELECT u.id, u.uuid, u.name
           FROM users u
           JOIN team_leader_executives tle ON u.id = tle.executive_id
           WHERE u.uuid = ? AND tle.team_leader_id = ? AND u.role = 'EXEC' AND u.is_active = 1`,
          [executiveId, req.user.userId]
        );
      }

      if (executives.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Executive not found or not assigned to your team'
        });
      }

      const executive = executives[0];

      // Check if part is already assigned
      const [existingTasks] = await db.execute(
        'SELECT id FROM tasks WHERE part_id = ?',
        [part.id]
      );

      if (existingTasks.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'This part is already assigned to an executive'
        });
      }

      // Create task assignment
      const taskUuid = uuidv4();
      const [taskResult] = await db.execute(
        'INSERT INTO tasks (uuid, part_id, assigned_by_tl_id, assigned_to_exec_id, note, status, assigned_at) VALUES (?, ?, ?, ?, ?, \"PENDING\", CURRENT_TIMESTAMP)',
        [taskUuid, part.id, req.user.userId, executive.id, note || null]
      );

      const taskId = taskResult.insertId;

      // Update leads with task_id
      await db.execute(
        'UPDATE leads SET task_id = ? WHERE part_id = ?',
        [taskId, part.id]
      );

      // Log the action
      await LeadImportController.logAction(req.user.userId, 'ASSIGN_TASK', 'task', taskUuid, req);

      return res.status(201).json({
        success: true,
        message: 'Part assigned to executive successfully',
        data: {
          task: {
            id: taskUuid,
            partId: partId,
            executiveName: executive.name,
            totalRows: part.total_rows,
            note: note,
            status: 'PENDING'
          }
        }
      });

    } catch (error) {
      console.error('Assign part to executive error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Get lead import records for TL
  static async getLeadRecords(req, res) {
    try {
      const { startDate, endDate, page = 1, limit = 10 } = req.query;
      const offset = (page - 1) * limit;

      let whereConditions = ['team_leader_id = ?'];
      let queryParams = [req.user.userId];

      if (startDate) {
        whereConditions.push('DATE(imported_at) >= ?');
        queryParams.push(startDate);
      }

      if (endDate) {
        whereConditions.push('DATE(imported_at) <= ?');
        queryParams.push(endDate);
      }

      const whereClause = whereConditions.join(' AND ');

      // Get total count
      const [countResult] = await db.execute(
        `SELECT COUNT(*) as total FROM lead_import_batches WHERE ${whereClause}`,
        queryParams
      );
      const totalRecords = countResult[0].total;

      // Get batches with pagination
      const [batches] = await db.execute(
        `SELECT uuid, original_filename, total_rows, import_status, imported_at,
                (SELECT COUNT(*) FROM lead_import_parts WHERE batch_id = lead_import_batches.id) as parts_count,
                (SELECT COUNT(*) FROM tasks t JOIN lead_import_parts lip ON t.part_id = lip.id WHERE lip.batch_id = lead_import_batches.id) as assigned_tasks
         FROM lead_import_batches 
         WHERE ${whereClause} 
         ORDER BY imported_at DESC 
         LIMIT ? OFFSET ?`,
        [...queryParams, parseInt(limit), offset]
      );

      return res.status(200).json({
        success: true,
        data: {
          records: batches.map(batch => ({
            id: batch.uuid,
            filename: batch.original_filename,
            totalRows: batch.total_rows,
            status: batch.import_status,
            importedAt: batch.imported_at,
            partsCount: batch.parts_count,
            assignedTasks: batch.assigned_tasks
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
      console.error('Get lead records error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Get executive records for TL
  static async getExecutiveRecords(req, res) {
    try {
      const { executiveId } = req.params;
      const { startDate, endDate } = req.query;

      // Verify executive is assigned to this TL
      // Check both team_assignments and team_leader_executives tables
      let [executives] = await db.execute(
        `SELECT u.id, u.uuid, u.name, u.email
         FROM users u
         JOIN team_assignments ta ON u.id = ta.executive_id
         WHERE u.uuid = ? AND ta.team_leader_id = ? AND u.role = 'EXEC'`,
        [executiveId, req.user.userId]
      );

      // If not found in team_assignments, try team_leader_executives table
      if (executives.length === 0) {
        [executives] = await db.execute(
          `SELECT u.id, u.uuid, u.name, u.email
           FROM users u
           JOIN team_leader_executives tle ON u.id = tle.executive_id
           WHERE u.uuid = ? AND tle.team_leader_id = ? AND u.role = 'EXEC'`,
          [executiveId, req.user.userId]
        );
      }

      if (executives.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Executive not found or not assigned to your team'
        });
      }

      const executive = executives[0];

      let dateCondition = '';
      let queryParams = [executive.id];

      if (startDate || endDate) {
        dateCondition = ' AND ';
        if (startDate && endDate) {
          dateCondition += 'DATE(t.assigned_at) BETWEEN ? AND ?';
          queryParams.push(startDate, endDate);
        } else if (startDate) {
          dateCondition += 'DATE(t.assigned_at) >= ?';
          queryParams.push(startDate);
        } else {
          dateCondition += 'DATE(t.assigned_at) <= ?';
          queryParams.push(endDate);
        }
      }

      // Get task summary
      const [taskSummary] = await db.execute(
        `SELECT 
          COUNT(*) as total_tasks,
          SUM(CASE WHEN t.status = 'PENDING' THEN 1 ELSE 0 END) as pending_tasks,
          SUM(CASE WHEN t.status = 'IN_PROGRESS' THEN 1 ELSE 0 END) as in_progress_tasks,
          SUM(CASE WHEN t.status = 'SUBMITTED' THEN 1 ELSE 0 END) as submitted_tasks,
          SUM(CASE WHEN t.status = 'COMPLETED' THEN 1 ELSE 0 END) as completed_tasks,
          SUM(lip.total_rows) as total_leads_assigned
         FROM tasks t
         JOIN lead_import_parts lip ON t.part_id = lip.id
         WHERE t.assigned_to_exec_id = ? ${dateCondition}`,
        queryParams
      );

      // Get status breakdown
      const [statusBreakdown] = await db.execute(
        `SELECT 
          l.current_status,
          COUNT(*) as count
         FROM leads l
         JOIN tasks t ON l.task_id = t.id
         WHERE t.assigned_to_exec_id = ? ${dateCondition}
         GROUP BY l.current_status`,
        queryParams
      );

      return res.status(200).json({
        success: true,
        data: {
          executive: {
            id: executive.uuid,
            name: executive.name,
            email: executive.email
          },
          summary: {
            totalTasks: taskSummary[0].total_tasks || 0,
            pendingTasks: taskSummary[0].pending_tasks || 0,
            inProgressTasks: taskSummary[0].in_progress_tasks || 0,
            submittedTasks: taskSummary[0].submitted_tasks || 0,
            completedTasks: taskSummary[0].completed_tasks || 0,
            totalLeadsAssigned: taskSummary[0].total_leads_assigned || 0
          },
          statusBreakdown: statusBreakdown.map(status => ({
            status: status.current_status,
            count: status.count
          }))
        }
      });

    } catch (error) {
      console.error('Get executive records error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Helper methods for data extraction
  static extractPrimaryName(row, headers) {
    const nameFields = ['name', 'full_name', 'contact_name', 'lead_name', 'customer_name'];
    for (const field of nameFields) {
      const value = LeadImportController.findFieldValue(row, headers, field);
      if (value) return value;
    }
    return null;
  }

  static extractPrimaryEmail(row, headers) {
    const emailFields = ['email', 'email_address', 'contact_email', 'lead_email'];
    for (const field of emailFields) {
      const value = LeadImportController.findFieldValue(row, headers, field);
      if (value && value.includes('@')) return value;
    }
    return null;
  }

  static extractPrimaryPhone(row, headers) {
    const phoneFields = ['phone', 'mobile', 'contact_number', 'phone_number', 'contact_phone'];
    for (const field of phoneFields) {
      const value = LeadImportController.findFieldValue(row, headers, field);
      if (value) return value;
    }
    return null;
  }

  static extractCompanyName(row, headers) {
    const companyFields = ['company', 'company_name', 'organization', 'business_name'];
    for (const field of companyFields) {
      const value = LeadImportController.findFieldValue(row, headers, field);
      if (value) return value;
    }
    return null;
  }

  static findFieldValue(row, headers, fieldName) {
    // Try exact match first
    if (row[fieldName]) return row[fieldName];
    
    // Try case-insensitive match
    const lowerFieldName = fieldName.toLowerCase();
    for (const header of headers) {
      if (header.toLowerCase() === lowerFieldName) {
        return row[header];
      }
    }
    
    // Try partial match
    for (const header of headers) {
      if (header.toLowerCase().includes(lowerFieldName)) {
        return row[header];
      }
    }
    
    return null;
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

module.exports = LeadImportController;