const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const passport = require('passport');
const db = require('../db');

// Login Page
router.get('/login', (req, res) => res.render('login', { error: null }));

// Register Page
router.get('/register', (req, res) => res.render('register', { error: null }));

// Register Handle
router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  let errors = [];

  if (!username || !password) {
    errors.push({ msg: 'Please enter all fields' });
  }

  if (password && password.length < 6) {
    errors.push({ msg: 'Password must be at least 6 characters' });
  }

  if (errors.length > 0) {
    res.render('register', {
      error: errors[0].msg,
      username
    });
  } else {
    try {
      const { rows } = await db.query('SELECT * FROM users WHERE username = $1', [username]);
      if (rows.length > 0) {
        res.render('register', {
          error: 'Username already exists',
          username
        });
      } else {
        const hashedPassword = await bcrypt.hash(password, 10);
        await db.query('INSERT INTO users (username, password) VALUES ($1, $2)', [username, hashedPassword]);
        res.redirect('/login');
      }
    } catch (err) {
      console.error(err);
      res.render('register', { error: 'Server error', username });
    }
  }
});

// Login Handle
router.post('/login', (req, res, next) => {
  passport.authenticate('local', {
    successRedirect: '/events',
    failureRedirect: '/login',
    failureMessage: true // can be used with connect-flash but we are keeping it simple
  })(req, res, next);
});

// Logout Handle
router.get('/logout', (req, res) => {
  req.logout((err) => {
    if (err) { return next(err); }
    res.redirect('/events');
  });
});

module.exports = router;
