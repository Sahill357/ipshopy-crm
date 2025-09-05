#!/usr/bin/env node

/**
 * Lead CRM Database Initialization Script
 * 
 * This script checks and initializes the Lead CRM database system.
 * Run this before starting the server for the first time.
 */

const mysql = require('mysql2/promise');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

console.log('🚀 Lead CRM Database Initialization Script');
console.log('===========================================\n');

// Database configurations
const adminDbConfig = {
  host: process.env.LEAD_CRM_DB_HOST || 'localhost',
  port: process.env.LEAD_CRM_DB_PORT || 3306,
  user: 'root', // Use root for initial setup
  password: process.env.MYSQL_ROOT_PASSWORD || '',
  multipleStatements: true
};

const leadCrmDbConfig = {
  host: process.env.LEAD_CRM_DB_HOST || 'localhost',
  port: process.env.LEAD_CRM_DB_PORT || 3306,
  user: process.env.LEAD_CRM_DB_USER || 'lead_crm_user',
  password: process.env.LEAD_CRM_DB_PASSWORD || 'LeadCRM@2024#Secure',
  database: process.env.LEAD_CRM_DB_NAME || 'lead_crm_system'
};

async function checkDatabaseExists() {
  console.log('📊 Checking if Lead CRM database exists...');
  
  try {
    const connection = await mysql.createConnection(adminDbConfig);
    const [rows] = await connection.execute(
      'SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME = ?',
      [leadCrmDbConfig.database]
    );
    await connection.end();
    
    if (rows.length > 0) {
      console.log('✅ Lead CRM database already exists');
      return true;
    } else {
      console.log('❌ Lead CRM database does not exist');
      return false;
    }
  } catch (error) {
    console.error('💥 Error checking database:', error.message);
    return false;
  }
}

async function checkUserExists() {
  console.log('👤 Checking if Lead CRM user exists...');
  
  try {
    const connection = await mysql.createConnection(adminDbConfig);
    const [rows] = await connection.execute(
      "SELECT User FROM mysql.user WHERE User = ? AND Host IN ('localhost', '%')",
      [leadCrmDbConfig.user]
    );
    await connection.end();
    
    if (rows.length > 0) {
      console.log('✅ Lead CRM user already exists');
      return true;
    } else {
      console.log('❌ Lead CRM user does not exist');
      return false;
    }
  } catch (error) {
    console.error('💥 Error checking user:', error.message);
    return false;
  }
}

async function runDatabaseSetup() {
  console.log('🔧 Running database setup script...');
  
  try {
    const setupScriptPath = path.join(__dirname, '..', 'setup_lead_crm_database.sql');
    const setupScript = await fs.readFile(setupScriptPath, 'utf8');
    
    const connection = await mysql.createConnection(adminDbConfig);
    await connection.query(setupScript);
    await connection.end();
    
    console.log('✅ Database setup completed successfully');
    return true;
  } catch (error) {
    console.error('💥 Error running setup script:', error.message);
    return false;
  }
}

async function testLeadCrmConnection() {
  console.log('🔌 Testing Lead CRM database connection...');
  
  try {
    const connection = await mysql.createConnection(leadCrmDbConfig);
    await connection.execute('SELECT 1');
    await connection.end();
    
    console.log('✅ Lead CRM connection test successful');
    return true;
  } catch (error) {
    console.error('💥 Lead CRM connection test failed:', error.message);
    return false;
  }
}

async function main() {
  try {
    console.log('Starting Lead CRM database initialization...\n');
    
    // Check if database and user exist
    const dbExists = await checkDatabaseExists();
    const userExists = await checkUserExists();
    
    // If either doesn't exist, run the setup script
    if (!dbExists || !userExists) {
      console.log('\n🛠️ Setting up Lead CRM database and user...');
      const setupSuccess = await runDatabaseSetup();
      
      if (!setupSuccess) {
        console.error('💥 Failed to set up database. Please check your MySQL configuration.');
        process.exit(1);
      }
    }
    
    // Test the final connection
    console.log('\n🧪 Final connection test...');
    const connectionSuccess = await testLeadCrmConnection();
    
    if (connectionSuccess) {
      console.log('\n🎉 Lead CRM database initialization completed successfully!');
      console.log('📋 Summary:');
      console.log(`   • Database: ${leadCrmDbConfig.database}`);
      console.log(`   • User: ${leadCrmDbConfig.user}`);
      console.log(`   • Host: ${leadCrmDbConfig.host}:${leadCrmDbConfig.port}`);
      console.log('\n✨ You can now start the Lead CRM server!');
    } else {
      console.error('\n💥 Database initialization failed. Please check your configuration.');
      process.exit(1);
    }
    
  } catch (error) {
    console.error('💥 Unexpected error during initialization:', error.message);
    process.exit(1);
  }
}

// Run the initialization
if (require.main === module) {
  main();
}

module.exports = { main };