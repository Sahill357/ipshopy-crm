#!/usr/bin/env node

/**
 * Simple Database Creation Script
 * This script creates the Lead CRM database using root credentials
 */

const mysql = require('mysql2/promise');
require('dotenv').config();

console.log('🔧 Creating Lead CRM Database...');
console.log('================================\n');

// Use root credentials to create database and user
const rootConfig = {
  host: process.env.LEAD_CRM_DB_HOST || 'localhost',
  port: process.env.LEAD_CRM_DB_PORT || 3306,
  user: 'root',
  password: process.env.MYSQL_ROOT_PASSWORD || '', // Empty password by default
  multipleStatements: true
};

async function createDatabase() {
  try {
    console.log('🔌 Connecting to MySQL as root...');
    const connection = await mysql.createConnection(rootConfig);
    
    console.log('📊 Creating Lead CRM database...');
    await connection.execute('CREATE DATABASE IF NOT EXISTS `lead_crm_system` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
    
    console.log('👤 Creating Lead CRM user...');
    await connection.execute("DROP USER IF EXISTS 'lead_crm_user'@'localhost'");
    await connection.execute("DROP USER IF EXISTS 'lead_crm_user'@'%'");
    await connection.execute("CREATE USER 'lead_crm_user'@'localhost' IDENTIFIED BY 'leadcrm2024'");
    await connection.execute("CREATE USER 'lead_crm_user'@'%' IDENTIFIED BY 'leadcrm2024'");
    
    console.log('🔐 Granting privileges...');
    await connection.execute("GRANT ALL PRIVILEGES ON lead_crm_system.* TO 'lead_crm_user'@'localhost'");
    await connection.execute("GRANT ALL PRIVILEGES ON lead_crm_system.* TO 'lead_crm_user'@'%'");
    await connection.execute("FLUSH PRIVILEGES");
    
    await connection.end();
    
    console.log('✅ Database and user created successfully!');
    return true;
    
  } catch (error) {
    console.error('❌ Error creating database:', error.message);
    return false;
  }
}

async function testNewConnection() {
  console.log('\n🧪 Testing Lead CRM connection...');
  
  const leadCrmConfig = {
    host: process.env.LEAD_CRM_DB_HOST || 'localhost',
    port: process.env.LEAD_CRM_DB_PORT || 3306,
    user: process.env.LEAD_CRM_DB_USER || 'lead_crm_user',
    password: process.env.LEAD_CRM_DB_PASSWORD || 'leadcrm2024',
    database: process.env.LEAD_CRM_DB_NAME || 'lead_crm_system'
  };
  
  try {
    const connection = await mysql.createConnection(leadCrmConfig);
    await connection.execute('SELECT 1');
    await connection.end();
    
    console.log('✅ Lead CRM connection test successful!');
    return true;
  } catch (error) {
    console.error('❌ Lead CRM connection test failed:', error.message);
    return false;
  }
}

async function main() {
  const createSuccess = await createDatabase();
  
  if (createSuccess) {
    const testSuccess = await testNewConnection();
    
    if (testSuccess) {
      console.log('\n🎉 Lead CRM database setup completed successfully!');
      console.log('📋 Next steps:');
      console.log('   1. Run: npm run db:test (to verify both databases)');
      console.log('   2. Run: npm start (to start the server)');
    } else {
      console.log('\n⚠️ Database created but connection test failed.');
      console.log('💡 Please check your .env configuration.');
    }
  } else {
    console.log('\n💥 Database creation failed.');
    console.log('💡 Please ensure:');
    console.log('   - MySQL/MariaDB service is running');
    console.log('   - Root user has access');
    console.log('   - No password conflicts');
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = { main };