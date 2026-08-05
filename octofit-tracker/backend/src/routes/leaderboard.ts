import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'Leaderboard index', leaderboard: [] });
});

export default router;
