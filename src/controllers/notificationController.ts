import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { getNotificationsByUser } from '../services/notificationService';

export const getUserNotifications = async (req: AuthRequest, res: Response) => {
  const notifications = await getNotificationsByUser(req.user!.id);
  res.json(notifications);
};
