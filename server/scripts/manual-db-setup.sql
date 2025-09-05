-- Manual Lead CRM Database Setup
-- Run this script as MySQL root user to create the Lead CRM database

-- Create the database
CREATE DATABASE IF NOT EXISTS `lead_crm_system` 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

-- Create the user (drop existing if needed)
DROP USER IF EXISTS 'lead_crm_user'@'localhost';
DROP USER IF EXISTS 'lead_crm_user'@'%';

CREATE USER 'lead_crm_user'@'localhost' IDENTIFIED BY 'leadcrm2024';
CREATE USER 'lead_crm_user'@'%' IDENTIFIED BY 'leadcrm2024';

-- Grant privileges
GRANT ALL PRIVILEGES ON lead_crm_system.* TO 'lead_crm_user'@'localhost';
GRANT ALL PRIVILEGES ON lead_crm_system.* TO 'lead_crm_user'@'%';

-- Apply the changes
FLUSH PRIVILEGES;

-- Use the database
USE lead_crm_system;

-- Create tables compatible with MariaDB
DROP TABLE IF EXISTS `audit_logs`;
DROP TABLE IF EXISTS `lead_status_logs`;
DROP TABLE IF EXISTS `leads`;
DROP TABLE IF EXISTS `tasks`;
DROP TABLE IF EXISTS `lead_import_parts`;
DROP TABLE IF EXISTS `lead_import_batches`;
DROP TABLE IF EXISTS `team_leader_executives`;
DROP TABLE IF EXISTS `users`;
DROP TABLE IF EXISTS `roles`;

-- Create roles table
CREATE TABLE `roles` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL UNIQUE,
  `description` text,
  `permissions` LONGTEXT NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_roles_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create users table
CREATE TABLE `users` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `uuid` varchar(36) NOT NULL,
  `role` ENUM('ADMIN', 'TL', 'EXEC') NOT NULL,
  `name` varchar(191) NOT NULL,
  `email` varchar(191) NOT NULL,
  `mobile` varchar(20),
  `password_hash` varchar(255) NULL,
  `password_set` tinyint(1) NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `last_login` timestamp NULL,
  `failed_login_attempts` int(11) NOT NULL DEFAULT 0,
  `locked_until` timestamp NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted_at` timestamp NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uuid` (`uuid`),
  UNIQUE KEY `email` (`email`),
  KEY `idx_users_role` (`role`),
  KEY `idx_users_email` (`email`),
  KEY `idx_users_active` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default roles
INSERT INTO `roles` (`name`, `description`, `permissions`) VALUES
('Admin', 'System Administrator with full access', '{"user_management": true, "lead_management": true, "import_leads": true, "assign_tasks": true, "view_reports": true, "system_settings": true}'),
('Team Leader', 'Team Leader with lead import and team management', '{"lead_management": true, "import_leads": true, "assign_tasks": true, "view_reports": true, "team_management": true}'),
('Executive', 'Executive with lead processing capabilities', '{"lead_processing": true, "update_lead_status": true, "view_assigned_tasks": true}');

-- Show success message
SELECT 'Lead CRM Database and User created successfully!' as status;
SELECT 'You can now test the connection using the test script' as next_step;