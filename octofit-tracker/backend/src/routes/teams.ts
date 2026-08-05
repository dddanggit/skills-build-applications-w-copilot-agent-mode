import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'Team index', teams: [] });
});

router.post('/', (req, res) => {
  res.status(201).json({ message: 'Team created', team: req.body });
});

export default router;
