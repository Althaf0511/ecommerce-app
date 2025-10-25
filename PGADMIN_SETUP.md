# 🐘 Database Setup using pgAdmin

## 📋 Step-by-Step Guide

### 1. Open pgAdmin

- Launch pgAdmin from your Start menu or desktop shortcut
- You'll see the pgAdmin interface in your browser (usually http://localhost:5050)

### 2. Connect to PostgreSQL Server

- In the left panel, expand "Servers"
- Right-click on "PostgreSQL 15" (or your version)
- Enter your PostgreSQL password when prompted
- This is the password you set during PostgreSQL installation

### 3. Create the Database

1. **Right-click on "Databases"** in the left panel
2. **Select "Create" → "Database..."**
3. **Fill in the details:**
   - **Database name:** `ecom_dev`
   - **Owner:** Leave as default (postgres)
   - Click **"Save"**

### 4. Create the User

1. **Expand your server** → **Login/Group Roles**
2. **Right-click on "Login/Group Roles"**
3. **Select "Create" → "Login/Group Role..."**
4. **Fill in the details:**
   - **General tab:**
     - **Name:** `ecom_user`
   - **Definition tab:**
     - **Password:** `supersecretpassword`
     - **Password (again):** `supersecretpassword`
   - **Privileges tab:**
     - Check **"Can login?"**
     - Check **"Create databases?"**
   - Click **"Save"**

### 5. Grant Permissions

1. **Right-click on the `ecom_dev` database**
2. **Select "Properties"**
3. **Go to "Security" tab**
4. **Click the "+" button** to add a new privilege
5. **Select:**
   - **Grantee:** `ecom_user`
   - **Privileges:** Check **"All"** or select specific privileges:
     - Connect
     - Create
     - Temporary
6. **Click "Save"**

### 6. Test the Connection

1. **Right-click on "Servers"**
2. **Select "Create" → "Server..."**
3. **Fill in the details:**
   - **General tab:**
     - **Name:** `Ecommerce Local`
   - **Connection tab:**
     - **Host name/address:** `localhost`
     - **Port:** `5432`
     - **Maintenance database:** `ecom_dev`
     - **Username:** `ecom_user`
     - **Password:** `supersecretpassword`
4. **Click "Save"**

## ✅ Verification

If the connection works, you should see:

- The `ecom_dev` database in your server
- No error messages
- Ability to browse the database structure

## 🚀 Next Steps

Once the database is set up:

1. **Test the backend connection**
2. **Start the applications**

## 🔧 Alternative: Using SQL Query

If you prefer, you can also run this SQL in pgAdmin's Query Tool:

```sql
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
```

## 🎯 Your .env Configuration

Your backend `.env` file is already configured with:

```
DB_HOST=localhost
DB_PORT=5432
DB_USER=ecom_user
DB_PASS=supersecretpassword
DB_NAME=ecom_dev
JWT_SECRET=mysecretkey
STRIPE_SECRET_KEY=sk_test_yourkeyhere
```

This matches exactly what we're setting up in pgAdmin!

