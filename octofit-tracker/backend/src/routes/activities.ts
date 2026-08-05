import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'Activity index', activities: [] });
});

router.post('/', (req, res) => {
  res.status(201).json({ message: 'Activity created', activity: req.body });
});

export default router;
