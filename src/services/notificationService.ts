import { query } from '../config/database';
import { Notification } from '../types';

export const createNotification = async (userId: number, message: string, type: string): Promise<Notification> => {
  const result = await query(
    'INSERT INTO notifications (user_id, message, type) VALUES ($1, $2, $3) RETURNING *',
    [userId, message, type]
  );
  return result.rows[0];
};

export const getNotificationsByUser = async (userId: number): Promise<Notification[]> => {
  const result = await query('SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
  return result.rows;
};
