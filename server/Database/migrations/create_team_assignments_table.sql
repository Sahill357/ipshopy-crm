-- Create team_assignments table for managing executive assignments to team leaders

CREATE TABLE IF NOT EXISTS team_assignments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    team_leader_id BIGINT NOT NULL,
    executive_id BIGINT NOT NULL,
    assigned_by BIGINT NOT NULL,
    assigned_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign key constraints
    FOREIGN KEY (team_leader_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (executive_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_by) REFERENCES users(id) ON DELETE CASCADE,
    
    -- Ensure an executive can only be assigned to one team leader at a time
    UNIQUE KEY unique_executive_assignment (executive_id),
    
    -- Indexes for performance
    INDEX idx_team_leader (team_leader_id),
    INDEX idx_executive (executive_id),
    INDEX idx_assigned_by (assigned_by)
) ENGINE=InnoDB;