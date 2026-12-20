import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { UserModel } from './class.model.js';
import { requireAuth, signToken } from './auth.middleware.js';

export const AuthRouter = Router();

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name: minimum 2 characters').max(50),
  email: z.string().trim().toLowerCase().email('Invalid email'),
  password: z.string().min(8, 'Password: minimum 8 characters').max(72),
});

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Invalid email'),
  password: z.string().min(1, 'Enter password'),
});

const publicUser = (u: { _id: unknown; name: string; email: string }) => ({
  id: String(u._id),
  name: u.name,
  email: u.email,
});

AuthRouter.post('/register', async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: parsed.error.issues[0].message });
  }
  const { name, email, password } = parsed.data;
  if (await UserModel.exists({ email })) {
    return res.status(409).json({ message: 'This email is already registered' });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await UserModel.create({ name, email, passwordHash });
  res.status(201).json({ token: signToken(String(user._id)), user: publicUser(user) });
});

AuthRouter.post('/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: parsed.error.issues[0].message });
  }
  const { email, password } = parsed.data;
  const user = await UserModel.findOne({ email }).select('+passwordHash');
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!user || !ok) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
  res.json({ token: signToken(String(user._id)), user: publicUser(user) });
});

AuthRouter.get('/me', requireAuth, async (_req, res) => {
  const user = await UserModel.findById(res.locals.userId);
  if (!user) return res.status(401).json({ message: 'User not found' });
  res.json(publicUser(user));
});
