#!/usr/bin/env node

/**
 * Lead CRM Database Connection Test Script
 * 
 * This script tests the Lead CRM database connection
 * to ensure the system is properly configured.
 */

const mysql = require('mysql2/promise');
require('dotenv').config();

console.log('🧪 Lead CRM Database Connection Test');
console.log('====================================\n');

// Lead CRM Database Configuration (Primary and Only Database)
const leadCrmConfig = {
  host: process.env.LEAD_CRM_DB_HOST || 'localhost',
  port: process.env.LEAD_CRM_DB_PORT || 3306,
  user: process.env.LEAD_CRM_DB_USER || 'lead_crm_user',
  password: process.env.LEAD_CRM_DB_PASSWORD || 'leadcrm2024',
  database: process.env.LEAD_CRM_DB_NAME || 'lead_crm_system'
};

async function testLeadCrmConnection() {
  console.log('📊 Testing Lead CRM Database Connection...');
  console.log(`   Host: ${leadCrmConfig.host}:${leadCrmConfig.port}`);
  console.log(`   Database: ${leadCrmConfig.database}`);
  console.log(`   User: ${leadCrmConfig.user}`);
  
  try {
    const connection = await mysql.createConnection(leadCrmConfig);
    
    // Test basic query
    const [result] = await connection.execute('SELECT 1 as test');
    
    // Check if tables exist
    const [tables] = await connection.execute('SHOW TABLES');
    
    await connection.end();
    
    console.log('✅ Lead CRM connection successful!');
    console.log(`   Tables found: ${tables.length}`);
    if (tables.length > 0) {
      console.log(`   Sample tables: ${tables.slice(0, 3).map(t => Object.values(t)[0]).join(', ')}`);
    }
    
    return true;
  } catch (error) {
    console.error('❌ Lead CRM connection failed:', error.message);
    return false;
  }
}

async function testDatabaseTables() {
  console.log('\n📋 Checking Lead CRM Database Tables...');
  
  try {
    const connection = await mysql.createConnection(leadCrmConfig);
    
    // Get list of tables
    const [tables] = await connection.execute('SHOW TABLES');
    
    if (tables.length === 0) {
      console.log('⚠️ No tables found in Lead CRM database');
      console.log('💡 Run the database setup script to create tables');
      await connection.end();
      return false;
    }
    
    console.log(`✅ Found ${tables.length} tables in Lead CRM database:`);
    tables.forEach(table => {
      const tableName = Object.values(table)[0];
      console.log(`   • ${tableName}`);
    });
    
    await connection.end();
    return true;
  } catch (error) {
    console.error('❌ Error checking tables:', error.message);
    return false;
  }
}

async function testDatabasePermissions() {
  console.log('\n🔐 Testing Database Permissions...');
  
  try {
    const connection = await mysql.createConnection(leadCrmConfig);
    
    // Test basic operations
    const tests = [
      { name: 'SELECT', query: 'SELECT 1 as test' },
      { name: 'SHOW TABLES', query: 'SHOW TABLES' },
      { name: 'CREATE TABLE', query: 'CREATE TABLE IF NOT EXISTS test_permissions (id INT PRIMARY KEY)' },
      { name: 'DROP TABLE', query: 'DROP TABLE IF EXISTS test_permissions' }
    ];
    
    const results = [];
    
    for (const test of tests) {
      try {
        await connection.execute(test.query);
        console.log(`   ✅ ${test.name}: Success`);
        results.push(true);
      } catch (error) {
        console.log(`   ❌ ${test.name}: Failed - ${error.message}`);
        results.push(false);
      }
    }
    
    await connection.end();
    
    const allPassed = results.every(result => result);
    if (allPassed) {
      console.log('✅ All permission tests passed!');
    } else {
      console.log('⚠️ Some permission tests failed - check user privileges');
    }
    
    return allPassed;
  } catch (error) {
    console.error('❌ Error testing permissions:', error.message);
    return false;
  }
}

async function main() {
  console.log('Starting Lead CRM database tests...\n');
  
  const connectionTest = await testLeadCrmConnection();
  const tablesTest = await testDatabaseTables();
  const permissionsTest = await testDatabasePermissions();
  
  console.log('\n📋 Test Summary:');
  console.log('================');
  console.log(`Database Connection: ${connectionTest ? '✅ Success' : '❌ Failed'}`);
  console.log(`Database Tables: ${tablesTest ? '✅ Ready' : '⚠️ Setup Needed'}`);
  console.log(`Database Permissions: ${permissionsTest ? '✅ Verified' : '⚠️ Limited'}`);
  
  if (connectionTest && tablesTest && permissionsTest) {
    console.log('\n🎉 Lead CRM database is fully configured and ready!');
    console.log('✨ You can now start the Lead CRM server.');
    console.log('\n🚀 To start the server:');
    console.log('   npm start              # Production mode');
    console.log('   npm run dev            # Development mode');
  } else {
    console.log('\n💡 Issues detected. Next steps:');
    if (!connectionTest) {
      console.log('   1. Verify MySQL service is running');
      console.log('   2. Check database credentials in .env file');
      console.log('   3. Run: npm run db:setup');
    }
    if (!tablesTest) {
      console.log('   1. Run database setup: npm run db:setup');
      console.log('   2. Or manually run: setup_lead_crm_database.sql');
    }
    if (!permissionsTest) {
      console.log('   1. Verify user permissions in MySQL');
      console.log('   2. Check GRANT statements in setup script');
    }
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = { main };