# 🔧 Database Connection Fix

## ❌ Current Issue

The database connection is failing because we're using generic credentials instead of your actual MySQL password.

## ✅ Solution

### Step 1: Update .env file with your MySQL password

**You need to edit the `backend/.env` file and replace `supersecretpassword` with your actual MySQL root password.**

Current .env file:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=supersecretpassword  ← Change this to your actual MySQL password
DB_NAME=ecom_dev
JWT_SECRET=mysecretkey
STRIPE_SECRET_KEY=sk_test_yourkeyhere
```

### Step 2: Create Database and User in SQLyog

1. **Open SQLyog**
2. **Connect using your root password**
3. **Run this SQL script:**

```sql
-- Create database
CREATE DATABASE ecom_dev;

-- Create user
CREATE USER 'ecom_user'@'localhost' IDENTIFIED BY 'supersecretpassword';

-- Grant privileges
GRANT ALL PRIVILEGES ON ecom_dev.* TO 'ecom_user'@'localhost';

-- Flush privileges
FLUSH PRIVILEGES;
```

### Step 3: Test Connection

After updating the .env file with your MySQL password, test the connection:

```powershell
cd backend
npx ts-node src/db-test.ts
```

**Expected output:**

```
✅ MySQL connection successful!
```

## 🎯 Two Options

### Option A: Use Root Credentials (Simpler)

- Keep `DB_USER=root` in .env
- Use your MySQL root password for `DB_PASS`
- Create the `ecom_dev` database in SQLyog

### Option B: Use Dedicated User (More Secure)

- Create `ecom_user` in SQLyog first
- Then update .env to use `ecom_user` credentials
- This is the recommended approach for production

## 🔍 Quick Test

Once you've updated the .env file with your actual MySQL password, run:

```powershell
cd backend
npx ts-node src/db-test.ts
```

If you see "✅ MySQL connection successful!" then the database is connected!
