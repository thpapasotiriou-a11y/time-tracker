const router = require('express').Router();
const pool = require('../db/pool');
const requireAuth = require('../middleware/requireAuth');

const ALLOWED_GROUP_BY = { activity: 'activity_name', category: 'category' };

router.get('/analytics', requireAuth, async (req, res, next) => {
  try {
    const { from, to, groupBy } = req.query;

    if (!from || !to) {
      return res.status(400).json({ error: 'from and to query params are required (YYYY-MM-DD)' });
    }

    const column = ALLOWED_GROUP_BY[groupBy] ?? 'activity_name';

    const result = await pool.query(
      `SELECT ${column} AS group_label, SUM(duration_minutes)::int AS total_minutes
       FROM time_logs
       WHERE user_id = $1
         AND log_date >= $2
         AND log_date <= $3
       GROUP BY ${column}
       ORDER BY total_minutes DESC`,
      [req.user.id, from, to]
    );

    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
