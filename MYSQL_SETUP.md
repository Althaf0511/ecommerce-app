# 🐬 MySQL Database Setup Guide

## 📋 Using SQLyog

### 1. Open SQLyog

- Launch SQLyog from your desktop or Start menu
- Connect to your MySQL server (usually localhost:3306)
- Use your MySQL root credentials

### 2. Create Database and User

#### Option A: Using SQLyog GUI

1. **Right-click in the left panel** → **"Create Database"**

   - Database name: `ecom_dev`
   - Collation: `utf8mb4_unicode_ci` (recommended)

2. **Go to Tools** → **"User Manager"**
   - Click **"New User"**
   - Username: `ecom_user`
   - Password: `supersecretpassword`
   - Host: `localhost`
   - Grant privileges: Select `ecom_dev` database and check **"All Privileges"**

#### Option B: Using SQL Script

1. **Open SQLyog**
2. **Go to Tools** → **"Query Browser"** or press **F9**
3. **Copy and paste the contents of `mysql-setup.sql`**
4. **Click "Execute"** or press **F5**

### 3. Verify Setup

Run this query to test the connection:

```sql
SELECT * FROM ecom_dev.test_connection;
```

You should see:

```
+----+----------------------------------+---------------------+
| id | message                          | created_at          |
+----+----------------------------------+---------------------+
|  1 | MySQL setup completed successfully! | 2024-01-01 12:00:00 |
+----+----------------------------------+---------------------+
```

## 🔧 Configuration Details

### Your Backend .env Configuration:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=ecom_user
DB_PASS=supersecretpassword
DB_NAME=ecom_dev
JWT_SECRET=mysecretkey
STRIPE_SECRET_KEY=sk_test_yourkeyhere
```

### MySQL Connection Details:

- **Host:** localhost
- **Port:** 3306 (default MySQL port)
- **Database:** ecom_dev
- **Username:** ecom_user
- **Password:** supersecretpassword

## 🚀 Next Steps

Once the database is set up:

### 1. Test Backend Connection

```powershell
cd backend
npm run start:dev
```

**Expected output:**

```
[Nest] 12345  - 01/01/2024, 12:00:00 PM     LOG [NestFactory] Starting Nest application...
[Nest] 12345  - 01/01/2024, 12:00:00 PM     LOG [InstanceLoader] AppModule dependencies initialized +15ms
[Nest] 12345  - 01/01/2024, 12:00:00 PM     LOG [NestApplication] Nest application successfully started +2ms
```

### 2. Test Frontend

```powershell
# Open a new terminal
cd frontend
npm run dev
```

**Expected output:**

```
  VITE v4.0.0  ready in 500 ms
  ➜  Local:   http://localhost:5173/
```

## 🐛 Troubleshooting

### If backend fails to start:

1. **Check MySQL service is running**
2. **Verify database exists:** `SHOW DATABASES;`
3. **Test user permissions:** `SHOW GRANTS FOR 'ecom_user'@'localhost';`
4. **Check .env file** in backend directory

### If connection fails:

1. **Verify MySQL is running:** Check Services or Task Manager
2. **Test connection in SQLyog** with the same credentials
3. **Check firewall settings**
4. **Verify port 3306 is not blocked**

### Common Issues:

- **Access denied:** Check username/password
- **Database doesn't exist:** Run the setup script
- **Connection refused:** MySQL service not running
- **Port 3306 in use:** Check if another MySQL instance is running

## ✅ Success Indicators

**Database is working when:**

- SQLyog connects successfully
- `test_connection` table exists and has data
- No permission errors

**Backend is working when:**

- No database connection errors
- "Nest application successfully started"
- API responds at http://localhost:3000

**Frontend is working when:**

- React app opens in browser
- No console errors
- Running on http://localhost:5173
