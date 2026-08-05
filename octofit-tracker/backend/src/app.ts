import express from 'express';
import db from './config/database';
import apiUrl from './config/api';
import { users, teams, activities, leaderboard, workouts } from './routes';
import seedDatabase from './scripts/seed';

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', env: process.env.NODE_ENV || 'development', apiUrl });
});

app.get('/api', (req, res) => {
  res.json({ message: 'OctoFit Tracker backend is running.', apiUrl });
});

app.use('/api/users', users);
app.use('/api/teams', teams);
app.use('/api/activities', activities);
app.use('/api/leaderboard', leaderboard);
app.use('/api/workouts', workouts);

// Initialize and populate the database
app.post('/init-populate-octofit_db', async (req, res) => {
  try {
    await seedDatabase();
    res.json({ message: 'Database initialized and populated' });
  } catch (error) {
    console.error('Init populate error:', error);
    res.status(500).json({ message: 'Failed to initialize database', error: String(error) });
  }
});

export default app;
