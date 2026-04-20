const express = require('express');
const router = express.Router();
const db = require('../db');
const { ensureAuthenticated } = require('../middleware/auth');

// Get all events
router.get('/', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM events ORDER BY date ASC');
    res.render('index', { events: rows });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// Show form to create new event
router.get('/new', ensureAuthenticated, (req, res) => {
  res.render('event-new');
});

// Create new event
router.post('/', ensureAuthenticated, async (req, res) => {
  const { title, description, date, location, image_url } = req.body;
  try {
    await db.query(
      'INSERT INTO events (title, description, date, location, image_url, organizer_id) VALUES ($1, $2, $3, $4, $5, $6)',
      [title, description, date, location, image_url || null, req.user.id]
    );
    res.redirect('/events');
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// Get single event details
router.get('/:id', async (req, res) => {
  try {
    const eventId = req.params.id;
    const { rows: eventRows } = await db.query('SELECT events.*, users.username as organizer FROM events LEFT JOIN users ON events.organizer_id = users.id WHERE events.id = $1', [eventId]);
    
    if (eventRows.length === 0) {
      return res.status(404).send('Event not found');
    }

    const event = eventRows[0];
    let isRegistered = false;

    if (req.user) {
      const { rows: regRows } = await db.query('SELECT * FROM registrations WHERE user_id = $1 AND event_id = $2', [req.user.id, eventId]);
      isRegistered = regRows.length > 0;
    }

    // Get attendees count
    const { rows: countRows } = await db.query('SELECT COUNT(*) FROM registrations WHERE event_id = $1', [eventId]);
    const attendeesCount = countRows[0].count;

    res.render('event-details', { event, isRegistered, attendeesCount });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// Register for event
router.post('/:id/register', ensureAuthenticated, async (req, res) => {
  try {
    const eventId = req.params.id;
    const userId = req.user.id;
    
    // Check if already registered
    const { rows } = await db.query('SELECT * FROM registrations WHERE user_id = $1 AND event_id = $2', [userId, eventId]);
    if (rows.length === 0) {
      await db.query('INSERT INTO registrations (user_id, event_id) VALUES ($1, $2)', [userId, eventId]);
    }
    res.redirect(`/events/${eventId}`);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
