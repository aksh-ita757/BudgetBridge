const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const db = require('../config/db');

router.get('/summary', auth, async (req, res) => {
  try {
    const [income] = await db.query(
      `SELECT COALESCE(SUM(amount), 0) AS total FROM transactions
       WHERE user_id = ? AND type = 'income' AND MONTH(date) = MONTH(CURDATE())`,
      [req.user.id]
    );
    const [expense] = await db.query(
      `SELECT COALESCE(SUM(amount), 0) AS total FROM transactions
       WHERE user_id = ? AND type = 'expense' AND MONTH(date) = MONTH(CURDATE())`,
      [req.user.id]
    );
    const [recent] = await db.query(
      `SELECT * FROM transactions WHERE user_id = ? ORDER BY date DESC LIMIT 5`,
      [req.user.id]
    );
    const [monthly] = await db.query(
      `SELECT MONTH(date) as month, type, SUM(amount) as total
       FROM transactions WHERE user_id = ? AND YEAR(date) = YEAR(CURDATE())
       GROUP BY MONTH(date), type ORDER BY month`,
      [req.user.id]
    );
    res.json({
      totalIncome: income[0].total,
      totalExpense: expense[0].total,
      balance: income[0].total - expense[0].total,
      recentTransactions: recent,
      monthlyData: monthly
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
