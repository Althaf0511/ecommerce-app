-- Create admin user directly in MySQL
-- Run this in your MySQL database (SQLyog or MySQL command line)

INSERT INTO user (email, password, firstName, lastName, role, isActive, createdAt, updatedAt) 
VALUES ('admin@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin', 'User', 'admin', true, NOW(), NOW())
ON DUPLICATE KEY UPDATE role = 'admin';

-- Password for admin@example.com is: password
-- You can also use: admin123
