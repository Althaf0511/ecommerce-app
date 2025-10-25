# 🐘 PostgreSQL Setup Guide

## 📥 Installation Steps

### Option 1: Download PostgreSQL Installer
1. Go to https://www.postgresql.org/download/windows/
2. Download the latest PostgreSQL installer (e.g., postgresql-15.x.x-windows-x64.exe)
3. Run the installer as Administrator
4. Follow the installation wizard:
   - Choose installation directory (default: `C:\Program Files\PostgreSQL\15`)
   - Set password for `postgres` superuser (remember this password!)
   - Choose port (default: 5432)
   - Choose locale (default: Default locale)

### Option 2: Using Chocolatey (if you have it)
```powershell
choco install postgresql
```

### Option 3: Using Scoop (if you have it)
```powershell
scoop install postgresql
```

## 🔧 After Installation

### 1. Add PostgreSQL to PATH
Add these to your system PATH:
- `C:\Program Files\PostgreSQL\15\bin`
- `C:\Program Files\PostgreSQL\15\lib`

### 2. Start PostgreSQL Service
```powershell
# Start the service
net start postgresql-x64-15

# Or start it via Services.msc
services.msc
# Find "postgresql-x64-15" and start it
```

### 3. Test Connection
```powershell
psql -U postgres
```

## 🗄️ Database Setup

Once PostgreSQL is running, execute these commands:

### Method 1: Using psql command line
```sql
-- Connect as postgres superuser
psql -U postgres

-- Create database
CREATE DATABASE ecom_dev;

-- Create user
CREATE USER ecom_user WITH PASSWORD 'supersecretpassword';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE ecom_dev TO ecom_user;

-- Connect to the database
\c ecom_dev;

-- Grant schema privileges
GRANT ALL ON SCHEMA public TO ecom_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO ecom_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO ecom_user;
```

### Method 2: Using the setup script
```powershell
# Run the setup script we created
psql -U postgres -f setup-database.sql
```

## ✅ Verify Setup

Test the connection with our application credentials:
```powershell
psql -U ecom_user -d ecom_dev -h localhost
```

## 🚨 Troubleshooting

### If psql is not recognized:
1. Add PostgreSQL bin directory to PATH
2. Restart your terminal/PowerShell
3. Try the full path: `"C:\Program Files\PostgreSQL\15\bin\psql.exe"`

### If connection fails:
1. Check if PostgreSQL service is running
2. Verify the port (default: 5432)
3. Check Windows Firewall settings
4. Ensure the user and database exist

### Common Issues:
- **Port 5432 already in use**: Change port in PostgreSQL config
- **Authentication failed**: Check username/password
- **Database does not exist**: Run the CREATE DATABASE command

## 🎯 Next Steps

Once PostgreSQL is set up:
1. Run the database setup commands above
2. Test the backend: `cd backend && npm run start:dev`
3. Test the frontend: `cd frontend && npm run dev`

