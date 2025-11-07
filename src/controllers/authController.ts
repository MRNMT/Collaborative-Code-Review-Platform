import { Request, Response } from 'express';
import { AuthRequest } from '../types';
import { createUser, getUserByEmail } from '../services/userService';
import { hashPassword, verifyPassword, generateToken } from '../services/authService';
import { BadRequestError } from '../utils/error';

export const register = async (req: Request, res: Response) => {
  const { email, password, name } = req.body;
  const existingUser = await getUserByEmail(email);
  if (existingUser) {
    throw new BadRequestError('Email already in use');
  }
  const passwordHash = await hashPassword(password);
  const user = await createUser(email, passwordHash, name);
  const token = generateToken(user);
  res.status(201).json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await getUserByEmail(email);
  if (!user || !(await verifyPassword(password, user.password_hash))) {
    throw new BadRequestError('Invalid credentials');
  }
  const token = generateToken(user);
  res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
};
