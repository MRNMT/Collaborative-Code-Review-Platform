import { query } from '../config/database';
import { Review } from '../types';
import { NotFoundError } from '../utils/error';

export const createReview = async (submissionId: number, reviewerId: number, action: 'approved' | 'changes_requested', comment?: string): Promise<Review> => {
  const result = await query(
    'INSERT INTO reviews (submission_id, reviewer_id, action, comment) VALUES ($1, $2, $3, $4) RETURNING *',
    [submissionId, reviewerId, action, comment]
  );
  return result.rows[0];
};

export const getReviewsBySubmission = async (submissionId: number): Promise<Review[]> => {
  const result = await query('SELECT * FROM reviews WHERE submission_id = $1 ORDER BY created_at DESC', [submissionId]);
  return result.rows;
};

export const approveSubmission = async (submissionId: number, reviewerId: number, comment?: string): Promise<Review> => {
  return await createReview(submissionId, reviewerId, 'approved', comment);
};

export const requestChanges = async (submissionId: number, reviewerId: number, comment?: string): Promise<Review> => {
  return await createReview(submissionId, reviewerId, 'changes_requested', comment);
};
