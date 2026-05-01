const router = require('express').Router();
const pool = require('../db/pool');
const requireAuth = require('../middleware/requireAuth');

router.get('/profile', requireAuth, async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT id, email, full_name, avatar_url, created_at FROM users WHERE id = $1',
      [req.user.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

router.put('/profile', requireAuth, async (req, res, next) => {
  try {
    const { full_name } = req.body;

    if (!full_name || typeof full_name !== 'string' || full_name.trim().length === 0) {
      return res.status(400).json({ error: 'full_name is required' });
    }
    if (full_name.trim().length > 255) {
      return res.status(400).json({ error: 'full_name must be 255 characters or fewer' });
    }

    const result = await pool.query(
      `UPDATE users SET full_name = $1, updated_at = NOW()
       WHERE id = $2
       RETURNING id, email, full_name, avatar_url`,
      [full_name.trim(), req.user.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
