import { query } from '../config/database';
import { User } from '../types';
import { NotFoundError } from '../utils/error';

export const createUser = async (email: string, passwordHash: string, name: string, role: 'submitter' | 'reviewer' = 'submitter'): Promise<User> => {
  const result = await query(
    'INSERT INTO users (email, password_hash, name, role) VALUES ($1, $2, $3, $4) RETURNING *',
    [email, passwordHash, name, role]
  );
  return result.rows[0];
};

export const getUserById = async (id: number): Promise<User> => {
  const result = await query('SELECT * FROM users WHERE id = $1', [id]);
  if (result.rows.length === 0) {
    throw new NotFoundError('User not found');
  }
  return result.rows[0];
};

export const getUserByEmail = async (email: string): Promise<User | null> => {
  const result = await query('SELECT * FROM users WHERE email = $1', [email]);
  return result.rows[0] || null;
};

export const updateUser = async (id: number, updates: Partial<Pick<User, 'name' | 'display_picture'>>): Promise<User> => {
  const fields = [];
  const values = [];
  let paramIndex = 1;

  if (updates.name !== undefined) {
    fields.push(`name = $${paramIndex++}`);
    values.push(updates.name);
  }
  if (updates.display_picture !== undefined) {
    fields.push(`display_picture = $${paramIndex++}`);
    values.push(updates.display_picture);
  }

  if (fields.length === 0) {
    return await getUserById(id);
  }

  values.push(id);
  const queryText = `UPDATE users SET ${fields.join(', ')} WHERE id = $${paramIndex} RETURNING *`;
  const result = await query(queryText, values);
  if (result.rows.length === 0) {
    throw new NotFoundError('User not found');
  }
  return result.rows[0];
};

export const deleteUser = async (id: number): Promise<void> => {
  const result = await query('DELETE FROM users WHERE id = $1', [id]);
  if (result.rowCount === 0) {
    throw new NotFoundError('User not found');
  }
};
