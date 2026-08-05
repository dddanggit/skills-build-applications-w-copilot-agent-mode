import express from 'express';
import db from './config/database';

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', env: process.env.NODE_ENV || 'development' });
});

app.get('/api', (req, res) => {
  res.json({ message: 'OctoFit Tracker backend is running.' });
});

export default app;
