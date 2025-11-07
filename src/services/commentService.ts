import { query } from '../config/database';
import { Comment } from '../types';
import { NotFoundError } from '../utils/error';

export const createComment = async (submissionId: number, userId: number, content: string, lineNumber?: number): Promise<Comment> => {
  const result = await query(
    'INSERT INTO comments (submission_id, user_id, content, line_number) VALUES ($1, $2, $3, $4) RETURNING *',
    [submissionId, userId, content, lineNumber]
  );
  return result.rows[0];
};

export const getCommentsBySubmission = async (submissionId: number): Promise<Comment[]> => {
  const result = await query('SELECT * FROM comments WHERE submission_id = $1 ORDER BY created_at ASC', [submissionId]);
  return result.rows;
};

export const getCommentById = async (id: number): Promise<Comment> => {
  const result = await query('SELECT * FROM comments WHERE id = $1', [id]);
  if (result.rows.length === 0) {
    throw new NotFoundError('Comment not found');
  }
  return result.rows[0];
};

export const updateComment = async (id: number, content: string): Promise<Comment> => {
  const result = await query('UPDATE comments SET content = $1 WHERE id = $2 RETURNING *', [content, id]);
  if (result.rows.length === 0) {
    throw new NotFoundError('Comment not found');
  }
  return result.rows[0];
};

export const deleteComment = async (id: number): Promise<void> => {
  const result = await query('DELETE FROM comments WHERE id = $1', [id]);
  if (result.rowCount === 0) {
    throw new NotFoundError('Comment not found');
  }
};

export const isUserCommentAuthor = async (commentId: number, userId: number): Promise<boolean> => {
  const comment = await getCommentById(commentId);
  return comment.user_id === userId;
};
