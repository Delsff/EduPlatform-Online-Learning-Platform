import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

export function signToken(userId: string) {
  return jwt.sign({ sub: userId }, process.env.JWT_SECRET!, { expiresIn: '7d' });
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization required' });
  }
  try {
    const payload = jwt.verify(header.slice(7), process.env.JWT_SECRET!) as jwt.JwtPayload;
    res.locals.userId = payload.sub;
    next();
  } catch {
    res.status(401).json({ message: 'Session expired, please log in again' });
  }
}
