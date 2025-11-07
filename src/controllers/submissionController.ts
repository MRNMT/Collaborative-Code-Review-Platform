import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { createSubmission, getSubmissionsByProject, getSubmissionById, updateSubmissionStatus, deleteSubmission, isUserSubmissionOwner } from '../services/submissionService';
import { isUserProjectMember, isUserProjectOwner } from '../services/projectService';
import { approveSubmission, requestChanges, getReviewsBySubmission } from '../services/reviewService';
import { createNotification } from '../services/notificationService';
import { broadcastToUser } from '../websocket';
import { ForbiddenError } from '../utils/error';

export const createSubmissionHandler = async (req: AuthRequest, res: Response) => {
  const { project_id, title, code_content } = req.body;
  const isMember = await isUserProjectMember(project_id, req.user!.id);
  const isOwner = await isUserProjectOwner(project_id, req.user!.id);
  if (!isMember && !isOwner) {
    throw new ForbiddenError('You must be a member of the project to create submissions');
  }
  const submission = await createSubmission(project_id, req.user!.id, title, code_content);
  res.status(201).json(submission);
};

export const getSubmissionsByProjectHandler = async (req: AuthRequest, res: Response) => {
  const projectId = parseInt(req.params.id);
  const isMember = await isUserProjectMember(projectId, req.user!.id);
  const isOwner = await isUserProjectOwner(projectId, req.user!.id);
  if (!isMember && !isOwner) {
    throw new ForbiddenError('You must be a member of the project to view submissions');
  }
  const submissions = await getSubmissionsByProject(projectId);
  res.json(submissions);
};

export const getSubmissionHandler = async (req: AuthRequest, res: Response) => {
  const submission = await getSubmissionById(parseInt(req.params.id));
  const isMember = await isUserProjectMember(submission.project_id, req.user!.id);
  const isOwner = await isUserProjectOwner(submission.project_id, req.user!.id);
  if (!isMember && !isOwner) {
    throw new ForbiddenError('You must be a member of the project to view this submission');
  }
  res.json(submission);
};

export const updateSubmissionStatusHandler = async (req: AuthRequest, res: Response) => {
  const submissionId = parseInt(req.params.id);
  const { status } = req.body;
  const submission = await getSubmissionById(submissionId);
  const isMember = await isUserProjectMember(submission.project_id, req.user!.id);
  const isOwner = await isUserProjectOwner(submission.project_id, req.user!.id);
  if (!isMember && !isOwner) {
    throw new ForbiddenError('You must be a member of the project to update submission status');
  }
  const updatedSubmission = await updateSubmissionStatus(submissionId, status);
  res.json(updatedSubmission);
};

export const deleteSubmissionHandler = async (req: AuthRequest, res: Response) => {
  const submissionId = parseInt(req.params.id);
  const isOwner = await isUserSubmissionOwner(submissionId, req.user!.id);
  if (!isOwner) {
    throw new ForbiddenError('Only the submitter can delete the submission');
  }
  await deleteSubmission(submissionId);
  res.status(204).send();
};

export const approveSubmissionHandler = async (req: AuthRequest, res: Response) => {
  const submissionId = parseInt(req.params.id);
  const { comment } = req.body;
  const submission = await getSubmissionById(submissionId);
  const isMember = await isUserProjectMember(submission.project_id, req.user!.id);
  const isOwner = await isUserProjectOwner(submission.project_id, req.user!.id);
  if (!isMember && !isOwner) {
    throw new ForbiddenError('You must be a member of the project to approve submissions');
  }
  const review = await approveSubmission(submissionId, req.user!.id, comment);
  await updateSubmissionStatus(submissionId, 'approved');

  // Create notification for the submitter
  if (submission.submitter_id !== req.user!.id) {
    await createNotification(submission.submitter_id, `Your submission "${submission.title}" has been approved`, 'review');
    // Broadcast via WebSocket
    const wss = (global as any).wss;
    if (wss) {
      broadcastToUser(wss, submission.submitter_id, JSON.stringify({ type: 'notification', message: `Your submission "${submission.title}" has been approved` }));
    }
  }

  res.status(201).json(review);
};

export const requestChangesHandler = async (req: AuthRequest, res: Response) => {
  const submissionId = parseInt(req.params.id);
  const { comment } = req.body;
  const submission = await getSubmissionById(submissionId);
  const isMember = await isUserProjectMember(submission.project_id, req.user!.id);
  const isOwner = await isUserProjectOwner(submission.project_id, req.user!.id);
  if (!isMember && !isOwner) {
    throw new ForbiddenError('You must be a member of the project to request changes');
  }
  const review = await requestChanges(submissionId, req.user!.id, comment);
  await updateSubmissionStatus(submissionId, 'changes_requested');

  // Create notification for the submitter
  if (submission.submitter_id !== req.user!.id) {
    await createNotification(submission.submitter_id, `Changes requested for your submission "${submission.title}"`, 'review');
    // Broadcast via WebSocket
    const wss = (global as any).wss;
    if (wss) {
      broadcastToUser(wss, submission.submitter_id, JSON.stringify({ type: 'notification', message: `Changes requested for your submission "${submission.title}"` }));
    }
  }

  res.status(201).json(review);
};

export const getReviewsHandler = async (req: AuthRequest, res: Response) => {
  const submissionId = parseInt(req.params.id);
  const submission = await getSubmissionById(submissionId);
  const isMember = await isUserProjectMember(submission.project_id, req.user!.id);
  const isOwner = await isUserProjectOwner(submission.project_id, req.user!.id);
  if (!isMember && !isOwner) {
    throw new ForbiddenError('You must be a member of the project to view reviews');
  }
  const reviews = await getReviewsBySubmission(submissionId);
  res.json(reviews);
};
