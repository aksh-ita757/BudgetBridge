const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const db = require('../config/db');

// Get all budgets with spending
router.get('/', auth, async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT b.*, COALESCE(SUM(t.amount), 0) AS spent
       FROM budgets b
       LEFT JOIN transactions t ON t.category = b.category
         AND t.user_id = b.user_id AND t.type = 'expense'
         AND MONTH(t.date) = MONTH(CURDATE())
       WHERE b.user_id = ?
       GROUP BY b.id`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Set budget
router.post('/', auth, async (req, res) => {
  const { category, limit_amount } = req.body;
  try {
    await db.query(
      `INSERT INTO budgets (user_id, category, limit_amount)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE limit_amount = ?`,
      [req.user.id, category, limit_amount, limit_amount]
    );
    res.status(201).json({ message: 'Budget set successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
