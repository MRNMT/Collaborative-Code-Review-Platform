import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { getUserById, updateUser, deleteUser } from '../services/userService';
import { ForbiddenError } from '../utils/error';

export const getUser = async (req: AuthRequest, res: Response) => {
  const user = await getUserById(parseInt(req.params.id));
  res.json({ id: user.id, email: user.email, name: user.name, display_picture: user.display_picture, role: user.role, created_at: user.created_at });
};

export const updateUserProfile = async (req: AuthRequest, res: Response) => {
  const userId = parseInt(req.params.id);
  if (req.user!.id !== userId) {
    throw new ForbiddenError('You can only update your own profile');
  }
  const { name, display_picture } = req.body;
  const updatedUser = await updateUser(userId, { name, display_picture });
  res.json({ id: updatedUser.id, email: updatedUser.email, name: updatedUser.name, display_picture: updatedUser.display_picture, role: updatedUser.role, created_at: updatedUser.created_at });
};

export const deleteUserProfile = async (req: AuthRequest, res: Response) => {
  const userId = parseInt(req.params.id);
  if (req.user!.id !== userId) {
    throw new ForbiddenError('You can only delete your own profile');
  }
  await deleteUser(userId);
  res.status(204).send();
};
