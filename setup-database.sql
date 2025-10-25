-- Database setup script for e-commerce application
-- Run these commands in PostgreSQL as superuser (postgres)

-- Create database
CREATE DATABASE ecom_dev;

-- Create user
CREATE USER ecom_user WITH PASSWORD 'supersecretpassword';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE ecom_dev TO ecom_user;

-- Connect to the database and grant schema privileges
\c ecom_dev;
GRANT ALL ON SCHEMA public TO ecom_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO ecom_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO ecom_user;

