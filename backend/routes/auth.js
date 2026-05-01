const router = require('express').Router();
const passport = require('passport');
const requireAuth = require('../middleware/requireAuth');

const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

router.get(
  '/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get(
  '/auth/google/callback',
  passport.authenticate('google', { failureRedirect: `${CLIENT_ORIGIN}/login` }),
  (_req, res) => {
    res.redirect(`${CLIENT_ORIGIN}/add`);
  }
);

router.get('/auth/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.session.destroy(() => {
      res.redirect(`${CLIENT_ORIGIN}/login`);
    });
  });
});

router.get('/api/me', requireAuth, (req, res) => {
  const { id, email, full_name, avatar_url } = req.user;
  res.json({ id, email, full_name, avatar_url });
});

module.exports = router;
