const passport = require('passport');
const { Strategy: GoogleStrategy } = require('passport-google-oauth20');
const pool = require('../db/pool');

passport.use(
  new GoogleStrategy(
    {
      clientID:     process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL:  'http://localhost:4000/auth/google/callback',
    },
    async (_accessToken, _refreshToken, profile, done) => {
      try {
        const googleId   = profile.id;
        const email      = profile.emails?.[0]?.value ?? '';
        const fullName   = profile.displayName ?? '';
        const avatarUrl  = profile.photos?.[0]?.value ?? null;

        const existing = await pool.query(
          'SELECT * FROM users WHERE google_id = $1',
          [googleId]
        );

        if (existing.rows.length > 0) {
          return done(null, existing.rows[0]);
        }

        const inserted = await pool.query(
          `INSERT INTO users (google_id, email, full_name, avatar_url)
           VALUES ($1, $2, $3, $4)
           RETURNING *`,
          [googleId, email, fullName, avatarUrl]
        );

        return done(null, inserted.rows[0]);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    done(null, result.rows[0] ?? false);
  } catch (err) {
    done(err, null);
  }
});

module.exports = passport;
