import { query } from '../config/database';
import { Submission } from '../types';
import { NotFoundError, ForbiddenError } from '../utils/error';

export const createSubmission = async (projectId: number, submitterId: number, title: string, codeContent: string): Promise<Submission> => {
  const result = await query(
    'INSERT INTO submissions (project_id, submitter_id, title, code_content) VALUES ($1, $2, $3, $4) RETURNING *',
    [projectId, submitterId, title, codeContent]
  );
  return result.rows[0];
};

export const getSubmissionsByProject = async (projectId: number): Promise<Submission[]> => {
  const result = await query('SELECT * FROM submissions WHERE project_id = $1', [projectId]);
  return result.rows;
};

export const getSubmissionById = async (id: number): Promise<Submission> => {
  const result = await query('SELECT * FROM submissions WHERE id = $1', [id]);
  if (result.rows.length === 0) {
    throw new NotFoundError('Submission not found');
  }
  return result.rows[0];
};

export const updateSubmissionStatus = async (id: number, status: 'pending' | 'in_review' | 'approved' | 'changes_requested'): Promise<Submission> => {
  const result = await query(
    'UPDATE submissions SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
    [status, id]
  );
  if (result.rows.length === 0) {
    throw new NotFoundError('Submission not found');
  }
  return result.rows[0];
};

export const deleteSubmission = async (id: number): Promise<void> => {
  const result = await query('DELETE FROM submissions WHERE id = $1', [id]);
  if (result.rowCount === 0) {
    throw new NotFoundError('Submission not found');
  }
};

export const isUserSubmissionOwner = async (submissionId: number, userId: number): Promise<boolean> => {
  const submission = await getSubmissionById(submissionId);
  return submission.submitter_id === userId;
};
