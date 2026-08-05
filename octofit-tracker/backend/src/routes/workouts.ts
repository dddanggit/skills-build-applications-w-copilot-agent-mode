import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'Workout index', workouts: [] });
});

router.post('/', (req, res) => {
  res.status(201).json({ message: 'Workout created', workout: req.body });
});

export default router;
