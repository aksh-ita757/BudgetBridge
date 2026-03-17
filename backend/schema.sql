-- BudgetBridge Database Schema
CREATE DATABASE IF NOT EXISTS budgetbridge;
USE budgetbridge;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  type ENUM('income', 'expense') NOT NULL,
  category VARCHAR(50) NOT NULL,
  date DATE NOT NULL,
  note TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS budgets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  category VARCHAR(50) NOT NULL,
  limit_amount DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_user_category (user_id, category),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Sample data
INSERT INTO users (name, email, password) VALUES
('Akshita Bhardwaj', 'akshita@example.com', '$2a$10$examplehashedpassword');

INSERT INTO transactions (user_id, title, amount, type, category, date) VALUES
(1, 'Salary', 50000, 'income', 'Salary', '2026-03-01'),
(1, 'Groceries', 3500, 'expense', 'Food', '2026-03-02'),
(1, 'Netflix', 799, 'expense', 'Entertainment', '2026-03-05'),
(1, 'Electricity Bill', 1200, 'expense', 'Utilities', '2026-03-07'),
(1, 'Freelance Project', 15000, 'income', 'Freelance', '2026-03-10');

INSERT INTO budgets (user_id, category, limit_amount) VALUES
(1, 'Food', 8000),
(1, 'Entertainment', 2000),
(1, 'Utilities', 3000),
(1, 'Transport', 2500);
