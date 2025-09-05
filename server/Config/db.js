const mysql = require('mysql2/promise');
require('dotenv').config();

// Lead CRM Database Configuration (Primary and Only Database)
const leadCrmDbConfig = {
  host: process.env.LEAD_CRM_DB_HOST || 'localhost',
  port: process.env.LEAD_CRM_DB_PORT || 3306,
  user: process.env.LEAD_CRM_DB_USER || 'lead_crm_user',
  password: process.env.LEAD_CRM_DB_PASSWORD || 'leadcrm2024',
  database: process.env.LEAD_CRM_DB_NAME || 'lead_crm_system',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Create connection pool for Lead CRM
const leadCrmPool = mysql.createPool(leadCrmDbConfig);

// Test Lead CRM database connection
const testLeadCrmConnection = async () => {
  try {
    const connection = await leadCrmPool.getConnection();
    console.log('✅ Lead CRM Database connected successfully');
    console.log(`📊 Database: ${leadCrmDbConfig.database}`);
    console.log(`🌐 Host: ${leadCrmDbConfig.host}:${leadCrmDbConfig.port}`);
    console.log(`👤 User: ${leadCrmDbConfig.user}`);
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Lead CRM Database connection failed:', error.message);
    console.error('💡 Please ensure:');
    console.error('   - MySQL server is running');
    console.error('   - Database "lead_crm_system" exists');
    console.error('   - User "lead_crm_user" has proper permissions');
    console.error('   - Run setup_lead_crm_database.sql to create the database and user');
    return false;
  }
};

// Initialize database connection
const initializeDatabases = async () => {
  console.log('🔌 Initializing Lead CRM database connection...');
  
  const leadCrmConnected = await testLeadCrmConnection();
  
  if (!leadCrmConnected) {
    console.warn('⚠️ Warning: Lead CRM Database not available. Please run database setup.');
    console.log('💡 To set up the Lead CRM database, run: npm run db:setup');
  } else {
    console.log('🚀 Lead CRM Database ready!\n');
  }
};

// Execute a query on Lead CRM database
const execute = async (query, params = []) => {
  try {
    const [results] = await leadCrmPool.execute(query, params);
    return [results];
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
};

// Graceful shutdown
const closeDatabases = async () => {
  console.log('🔌 Closing database connection...');
  await leadCrmPool.end();
  console.log('✅ Database connection closed');
};

// Handle process termination
process.on('SIGINT', closeDatabases);
process.on('SIGTERM', closeDatabases);

// Export the Lead CRM database connection and utilities
module.exports = {
  // Main Lead CRM database (promise-based)
  execute,
  leadCrmPool,
  
  // Utilities
  initializeDatabases,
  testLeadCrmConnection,
  closeDatabases,
  
  // Legacy compatibility (for existing code)
  default: leadCrmPool
};