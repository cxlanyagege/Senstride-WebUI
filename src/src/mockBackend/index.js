import express from 'express';
import passport from 'passport';
import GoogleStrategy from 'passport-google-oauth20';
import dotenv from 'dotenv';
import cors from 'cors';
import session from 'express-session';
import bodyParser from 'body-parser';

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
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));

// Body parser middleware for JSON payloads
app.use(bodyParser.json());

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

// Simple in-memory user "database"
const users = [];

// Passport configuration
passport.use(
  new GoogleStrategy.Strategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.CALLBACK_URL,
    },
    (accessToken, refreshToken, profile, done) => {
      // Simplified user lookup or creation
      let user = users.find(u => u.id === profile.id);
      if (!user) {
        user = {
          id: profile.id,
          displayName: profile.displayName,
          email: profile.emails && profile.emails[0].value,
          role: profile._json.role || 'user',
          provider: 'google',
        };
        users.push(user);
      }
      return done(null, user);
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser((id, done) => {
  const user = users.find(u => u.id === id);
  done(null, user);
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

// Local user registration endpoint
app.post('/auth/register', (req, res) => {
  const { firstName, lastName, username, password } = req.body;

  if (!firstName || !lastName || !username || !password) {
    return res.status(400).json({ message: 'Please provide firstName, lastName, username, and password.' });
  }

  // Check if username already exists
  const existingUser = users.find(u => u.username === username);
  if (existingUser) {
    return res.status(409).json({ message: 'Username already taken' });
  }

  // Create new user - in a real app, hash the password before saving!
  const newUser = {
    id: `local-${Date.now()}`,
    firstName,
    lastName,
    username,
    password, // WARNING: store hashed password in real apps!
    role: 'user',
    provider: 'local',
  };

  users.push(newUser);

  // Respond with created user info (excluding password)
  const { password: _, ...userWithoutPassword } = newUser;
  res.status(201).json(userWithoutPassword);
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});