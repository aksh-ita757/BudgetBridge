# 💰 BudgetBridge – Personal Finance Tracker

A full-stack personal finance management web application that helps users track income, expenses, and budgets with real-time analytics and visual dashboards.

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, React Router, Recharts |
| Backend | Node.js, Express.js, REST API |
| Database | MySQL (relational schema with joins) |
| Auth | JWT-based authentication, bcrypt password hashing |

## ✨ Features

- **User Authentication** – Secure register/login with JWT tokens
- **Transaction Management** – Add, view, filter, and delete income/expense transactions
- **Budget Tracking** – Set monthly category-wise budgets with live progress bars and overspend alerts
- **Analytics Dashboard** – Monthly bar chart, category-wise pie chart, balance summary cards
- **RESTful API** – Clean backend API with protected routes and MySQL aggregations

## 📁 Project Structure

```
BudgetBridge/
├── backend/
│   ├── config/db.js          # MySQL connection pool
│   ├── middleware/auth.js    # JWT auth middleware
│   ├── routes/
│   │   ├── auth.js           # POST /register, /login
│   │   ├── transactions.js   # CRUD + category grouping
│   │   ├── budgets.js        # Budget with live spending JOIN
│   │   └── dashboard.js      # Summary + monthly aggregates
│   ├── schema.sql            # MySQL schema + sample data
│   └── server.js             # Express app entry point
└── frontend/
    └── src/
        ├── context/AuthContext.jsx   # Global auth state
        ├── pages/
        │   ├── Dashboard.jsx         # Charts + summary
        │   ├── Transactions.jsx      # Add/filter/delete
        │   ├── Budgets.jsx           # Budget progress
        │   ├── Login.jsx
        │   └── Register.jsx
        └── components/Navbar.jsx
```

## ⚙️ Setup & Run

### 1. Database
```sql
mysql -u root -p < backend/schema.sql
```

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env   # fill in your DB credentials
npm run dev            # runs on http://localhost:5000
```

### 3. Frontend
```bash
cd frontend
npm install
npm start              # runs on http://localhost:3000
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login + get JWT |
| GET | /api/transactions | Get all transactions |
| POST | /api/transactions | Add transaction |
| DELETE | /api/transactions/:id | Delete transaction |
| GET | /api/transactions/by-category | Spending by category |
| GET | /api/budgets | Get budgets with live spent |
| POST | /api/budgets | Set/update budget |
| GET | /api/dashboard/summary | Monthly summary + charts data |

## 👩‍💻 Author
Akshita Bhardwaj | B.Tech CSE | Graphic Era University
