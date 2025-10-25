-- MySQL Database Setup Script for E-commerce Application
-- Run this in SQLyog or MySQL Workbench

-- Create database
CREATE DATABASE ecom_dev;

-- Create user and grant privileges
CREATE USER 'ecom_user'@'localhost' IDENTIFIED BY 'supersecretpassword';

-- Grant all privileges on the database
GRANT ALL PRIVILEGES ON ecom_dev.* TO 'ecom_user'@'localhost';

-- Flush privileges to ensure changes take effect
FLUSH PRIVILEGES;

-- Optional: Create a test table to verify connection
USE ecom_dev;
CREATE TABLE test_connection (
    id INT AUTO_INCREMENT PRIMARY KEY,
    message VARCHAR(255) DEFAULT 'Database connection successful!',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert test data
INSERT INTO test_connection (message) VALUES ('MySQL setup completed successfully!');
