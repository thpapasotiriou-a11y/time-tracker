const router = require('express').Router();
const pool = require('../db/pool');
const requireAuth = require('../middleware/requireAuth');

router.post('/logs', requireAuth, async (req, res, next) => {
  try {
    const { category, activity_name, description, log_date, start_time, end_time, duration_minutes } = req.body;

    if (!category || !activity_name || !log_date || !start_time || !end_time) {
      return res.status(400).json({ error: 'category, activity_name, log_date, start_time and end_time are required' });
    }
    if (category.length > 50)      return res.status(400).json({ error: 'category must be 50 characters or fewer' });
    if (activity_name.length > 100) return res.status(400).json({ error: 'activity_name must be 100 characters or fewer' });
    if (description && description.length > 500) return res.status(400).json({ error: 'description must be 500 characters or fewer' });
    if (end_time <= start_time) {
      return res.status(400).json({ error: 'end_time must be after start_time on the same day' });
    }

    const result = await pool.query(
      `INSERT INTO time_logs (user_id, category, activity_name, description, log_date, start_time, end_time, duration_minutes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [req.user.id, category, activity_name, description || null, log_date, start_time, end_time, duration_minutes]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

router.get('/logs', requireAuth, async (req, res, next) => {
  try {
    const { date, year, month } = req.query;

    if (date) {
      const result = await pool.query(
        `SELECT * FROM time_logs
         WHERE user_id = $1 AND log_date = $2
         ORDER BY start_time ASC`,
        [req.user.id, date]
      );
      return res.json(result.rows);
    }

    if (year && month) {
      const result = await pool.query(
        `SELECT log_date, SUM(duration_minutes)::int AS total_minutes
         FROM time_logs
         WHERE user_id = $1
           AND EXTRACT(year  FROM log_date) = $2
           AND EXTRACT(month FROM log_date) = $3
         GROUP BY log_date
         ORDER BY log_date ASC`,
        [req.user.id, parseInt(year, 10), parseInt(month, 10)]
      );
      return res.json(result.rows);
    }

    return res.status(400).json({ error: 'Provide either ?date=YYYY-MM-DD or ?year=YYYY&month=MM' });
  } catch (err) {
    next(err);
  }
});

router.put('/logs/:id', requireAuth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { category, activity_name, description, log_date, start_time, end_time, duration_minutes } = req.body;

    const existing = await pool.query(
      'SELECT * FROM time_logs WHERE id = $1 AND user_id = $2',
      [id, req.user.id]
    );
    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Log not found' });
    }

    if (end_time && start_time && end_time <= start_time) {
      return res.status(400).json({ error: 'end_time must be after start_time' });
    }

    const result = await pool.query(
      `UPDATE time_logs
       SET category         = COALESCE($1, category),
           activity_name    = COALESCE($2, activity_name),
           description      = COALESCE($3, description),
           log_date         = COALESCE($4, log_date),
           start_time       = COALESCE($5, start_time),
           end_time         = COALESCE($6, end_time),
           duration_minutes = COALESCE($7, duration_minutes),
           updated_at       = NOW()
       WHERE id = $8 AND user_id = $9
       RETURNING *`,
      [category, activity_name, description, log_date, start_time, end_time, duration_minutes, id, req.user.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

router.delete('/logs/:id', requireAuth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'DELETE FROM time_logs WHERE id = $1 AND user_id = $2',
      [id, req.user.id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Log not found' });
    }
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
