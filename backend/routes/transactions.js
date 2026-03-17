const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const db = require('../config/db');

// Get all transactions
router.get('/', auth, async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM transactions WHERE user_id = ? ORDER BY date DESC',
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add transaction
router.post('/', auth, async (req, res) => {
  const { title, amount, type, category, date, note } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO transactions (user_id, title, amount, type, category, date, note) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [req.user.id, title, amount, type, category, date || new Date(), note]
    );
    const [rows] = await db.query('SELECT * FROM transactions WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete transaction
router.delete('/:id', auth, async (req, res) => {
  try {
    await db.query('DELETE FROM transactions WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Spending by category
router.get('/by-category', auth, async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT category, SUM(amount) as total FROM transactions
       WHERE user_id = ? AND type = 'expense'
       GROUP BY category ORDER BY total DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
