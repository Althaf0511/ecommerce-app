# 🚀 How to Run the Applications

## ⚠️ Important: Run from Correct Directories

The error you're seeing happens because you're running npm commands from the root directory (`D:\Ecommerce`), but the `package.json` files are in the subdirectories.

## 🎯 Correct Way to Run Applications

### 1. Start the Backend (NestJS)

```powershell
# Navigate to backend directory
cd backend

# Install dependencies (if not done already)
npm install

# Start the backend in development mode
npm run start:dev
```

**Expected output:**

```
[Nest] 12345  - 01/01/2024, 12:00:00 PM     LOG [NestFactory] Starting Nest application...
[Nest] 12345  - 01/01/2024, 12:00:00 PM     LOG [InstanceLoader] AppModule dependencies initialized +15ms
[Nest] 12345  - 01/01/2024, 12:00:00 PM     LOG [NestApplication] Nest application successfully started +2ms
```

### 2. Start the Frontend (React)

```powershell
# Open a NEW terminal/PowerShell window
# Navigate to frontend directory
cd frontend

# Install dependencies (if not done already)
npm install

# Start the frontend in development mode
npm run dev
```

**Expected output:**

```
  VITE v4.0.0  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## 🔧 Step-by-Step Instructions

### Terminal 1 (Backend):

```powershell
cd D:\Ecommerce\backend
npm run start:dev
```

### Terminal 2 (Frontend):

```powershell
cd D:\Ecommerce\frontend
npm run dev
```

## 🌐 Access Your Applications

- **Frontend (React):** http://localhost:5173
- **Backend API:** http://localhost:3000
- **Backend API with /api prefix:** http://localhost:3000/api

## 🐛 Troubleshooting

### If backend fails to start:

1. **Check if PostgreSQL is running**
2. **Verify database connection** (use pgAdmin to test)
3. **Check .env file** in backend directory
4. **Look for error messages** in the terminal

### If frontend fails to start:

1. **Check if port 5173 is available**
2. **Verify .env file** in frontend directory
3. **Try a different port:** `npm run dev -- --port 3001`

### Common Issues:

- **Port already in use:** Change the port in the respective config files
- **Database connection failed:** Set up PostgreSQL database first
- **Module not found:** Run `npm install` in the respective directories

## 📁 Directory Structure Reminder

```
D:\Ecommerce\
├── backend/          # ← Run npm commands here
│   ├── package.json
│   └── .env
├── frontend/         # ← Run npm commands here
│   ├── package.json
│   └── .env
└── README.md
```

## ✅ Success Indicators

**Backend is working when:**

- You see "Nest application successfully started"
- No database connection errors
- API responds at http://localhost:3000

**Frontend is working when:**

- Browser opens automatically to http://localhost:5173
- You see the React welcome page
- No console errors in browser

