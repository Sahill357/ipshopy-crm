#!/usr/bin/env node

/**
 * Create Test Users for Lead CRM System
 * 
 * This script creates test users in the Lead CRM database for testing login functionality.
 */

const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

console.log('🧪 Creating Test Users for Lead CRM System');
console.log('=============================================\n');

// Lead CRM Database Configuration
const leadCrmDbConfig = {
  host: process.env.LEAD_CRM_DB_HOST || 'localhost',
  port: process.env.LEAD_CRM_DB_PORT || 3306,
  user: process.env.LEAD_CRM_DB_USER || 'lead_crm_user',
  password: process.env.LEAD_CRM_DB_PASSWORD || 'leadcrm2024',
  database: process.env.LEAD_CRM_DB_NAME || 'lead_crm_system'
};

async function createTestUsers() {
  let connection;
  
  try {
    console.log('🔌 Connecting to Lead CRM database...');
    connection = await mysql.createConnection(leadCrmDbConfig);
    console.log('✅ Connected successfully!\n');
    
    // Test users to create
    const testUsers = [
      {
        role: 'ADMIN',
        name: 'System Administrator',
        email: 'admin@leadcrm.com',
        password: 'Admin@123',
        mobile: '+1234567890'
      },
      {
        role: 'TL',
        name: 'Team Leader',
        email: 'teamlead@leadcrm.com',
        password: 'TeamLead@123',
        mobile: '+1234567891'
      },
      {
        role: 'EXEC',
        name: 'Executive User',
        email: 'executive@leadcrm.com',
        password: 'Executive@123',
        mobile: '+1234567892'
      }
    ];
    
    console.log('👥 Creating test users...\n');
    
    for (const userData of testUsers) {
      try {
        // Check if user already exists
        const [existingUsers] = await connection.execute(
          'SELECT id FROM users WHERE email = ?',
          [userData.email]
        );
        
        if (existingUsers.length > 0) {
          console.log(`⚠️  User ${userData.email} already exists, skipping...`);
          continue;
        }
        
        // Hash the password
        const saltRounds = 12;
        const passwordHash = await bcrypt.hash(userData.password, saltRounds);
        
        // Create the user
        const [result] = await connection.execute(
          `INSERT INTO users (uuid, role, name, email, mobile, password_hash, password_set, is_active, created_at, updated_at) 
           VALUES (?, ?, ?, ?, ?, ?, 1, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`,
          [
            uuidv4(),
            userData.role,
            userData.name,
            userData.email,
            userData.mobile,
            passwordHash
          ]
        );
        
        console.log(`✅ Created ${userData.role} user: ${userData.email}`);
        console.log(`   Name: ${userData.name}`);
        console.log(`   Password: ${userData.password}`);
        console.log(`   User ID: ${result.insertId}\n`);
        
      } catch (error) {
        console.error(`❌ Error creating user ${userData.email}:`, error.message);
      }
    }
    
    // Display summary
    const [users] = await connection.execute('SELECT id, role, name, email, is_active, created_at FROM users ORDER BY role, created_at');
    
    console.log('📋 Current users in Lead CRM database:');
    console.log('=====================================');
    
    if (users.length === 0) {
      console.log('No users found.');
    } else {
      users.forEach(user => {
        console.log(`• ${user.role.padEnd(6)} | ${user.name.padEnd(20)} | ${user.email.padEnd(25)} | ${user.is_active ? 'Active' : 'Inactive'}`);
      });
    }
    
    console.log('\n🎉 Test users creation completed!');
    console.log('\n💡 You can now login using any of the test accounts:');
    console.log('   Frontend URL: http://localhost:3000');
    console.log('   Use the Lead CRM Login component (/lead-crm/login)');
    console.log('\n🔐 Test Credentials:');
    testUsers.forEach(user => {
      console.log(`   ${user.role}: ${user.email} / ${user.password}`);
    });
    
  } catch (error) {
    console.error('💥 Error creating test users:', error.message);
    console.log('\n🔧 Please ensure:');
    console.log('   - MySQL server is running');
    console.log('   - Lead CRM database exists');
    console.log('   - Database credentials are correct in .env file');
    console.log('   - Run: npm run db:setup (if not done already)');
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
      console.log('\n🔌 Database connection closed');
    }
  }
}

// Run the script
if (require.main === module) {
  createTestUsers();
}

module.exports = { createTestUsers };