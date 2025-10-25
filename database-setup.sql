-- E-commerce Database Setup Script
-- Run this in pgAdmin Query Tool

-- Create database
CREATE DATABASE ecom_dev;

-- Create user
CREATE USER ecom_user WITH PASSWORD 'supersecretpassword';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE ecom_dev TO ecom_user;

-- Connect to the database (this will be done automatically in pgAdmin)
-- \c ecom_dev;

-- Grant schema privileges (run these after connecting to ecom_dev database)
GRANT ALL ON SCHEMA public TO ecom_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO ecom_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO ecom_user;

