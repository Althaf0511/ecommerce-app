# 🛒 Full-Stack E-commerce Application

A modern full-stack e-commerce application built with React, NestJS, PostgreSQL, and TypeORM.

## 🏗️ Tech Stack

- **Frontend**: React + Vite + TypeScript
- **Backend**: NestJS + TypeScript
- **Database**: MySQL
- **ORM**: TypeORM
- **Authentication**: JWT
- **Payments**: Stripe
- **Notifications**: Email + SMS (Twilio)

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### 1. Database Setup

First, make sure MySQL is running locally, then run:

**Using SQLyog:**

1. Open SQLyog and connect to MySQL
2. Run the `mysql-setup.sql` script
3. Or manually create database and user (see MYSQL_SETUP.md)

**Using MySQL Command Line:**

```bash
mysql -u root -p
source mysql-setup.sql
```

### 2. Backend Setup

```bash
cd backend
npm install
npm run start:dev
```

The backend will run on `http://localhost:3000`

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📁 Project Structure

```
ecommerce/
├── frontend/          # React app (Vite + TypeScript)
├── backend/           # NestJS app
├── setup-database.sql # Database setup script
└── README.md
```

## 🔧 Environment Variables

### Backend (.env in backend/)

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=ecom_user
DB_PASS=supersecretpassword
DB_NAME=ecom_dev
JWT_SECRET=mysecretkey
STRIPE_SECRET_KEY=sk_test_yourkeyhere
```

### Frontend (.env in frontend/)

```
VITE_API_BASE_URL=http://localhost:3000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_yourkeyhere
```

## 🎯 Next Steps

Your full-stack environment is ready! Future features to implement:

1. **JWT Authentication** - User login/register
2. **Role-based Access** - Admin/User permissions
3. **Product Management** - CRUD operations
4. **Shopping Cart** - Add/remove items
5. **Stripe Integration** - Payment processing
6. **Email Notifications** - Order confirmations
7. **SMS Notifications** - Order updates

## 🛠️ Development

- Backend API: `http://localhost:3000`
- Frontend: `http://localhost:5173`
- Database: MySQL on `localhost:3306`

Happy coding! 🚀
