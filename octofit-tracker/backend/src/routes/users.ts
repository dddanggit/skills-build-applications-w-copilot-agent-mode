import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'User index', users: [] });
});

router.post('/', (req, res) => {
  res.status(201).json({ message: 'User created', user: req.body });
});

export default router;
