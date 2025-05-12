import express from 'express';
import passport from 'passport';
import GoogleStrategy from 'passport-google-oauth20';
import dotenv from 'dotenv';
import cors from 'cors';
import session from 'express-session';

dotenv.config();

// Verify environment variables
const requiredEnvVars = ['GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET', 'CALLBACK_URL', 'FRONTEND_URL'];
for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    console.error(`Error: Missing environment variable ${envVar}`);
    process.exit(1);
  }
}

const app = express();
const port = process.env.PORT || 3000;

// Enable CORS
app.use(cors({ origin: process.env.FRONTEND_URL }));

// Session middleware
app.use(
  session({
    secret: 'your-session-secret', // Replace with a strong secret in production
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }, // Set secure: true in production with HTTPS
  })
);

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());

// Passport configuration
passport.use(
  new GoogleStrategy.Strategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.CALLBACK_URL,
    },
    (accessToken, refreshToken, profile, done) => {
      return done(null, { ...profile, role: profile._json.role || 'user' });
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((obj, done) => {
  done(null, obj);
});

// OAuth route
app.get('/auth/google', (req, res, next) => {
  const role = req.query.role || 'user';
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    state: role,
  })(req, res, next);
});

// Callback route
app.get(
  '/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => {
    const user = req.user;
    const role = req.query.state || user.role;
    res.redirect(`${process.env.FRONTEND_URL}/auth/callback?role=${role}&user=${encodeURIComponent(JSON.stringify(user))}`);
  }
);

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});