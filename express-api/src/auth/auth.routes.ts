import { Router } from 'express';
import { requireAuth } from './auth.middlewares.js';
import { login, me, register } from './auth.controllers.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', requireAuth, me);

export default router;