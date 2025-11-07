import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { createComment, getCommentsBySubmission, getCommentById, updateComment, deleteComment, isUserCommentAuthor } from '../services/commentService';
import { getSubmissionById } from '../services/submissionService';
import { isUserProjectMember, isUserProjectOwner } from '../services/projectService';
import { createNotification } from '../services/notificationService';
import { broadcastToUser } from '../websocket';
import { ForbiddenError } from '../utils/error';

export const addCommentHandler = async (req: AuthRequest, res: Response) => {
  const submissionId = parseInt(req.params.id);
  const { content, line_number } = req.body;
  const submission = await getSubmissionById(submissionId);
  const isMember = await isUserProjectMember(submission.project_id, req.user!.id);
  const isOwner = await isUserProjectOwner(submission.project_id, req.user!.id);
  if (!isMember && !isOwner) {
    throw new ForbiddenError('You must be a member of the project to comment');
  }
  if (req.user!.role === 'submitter') {
    throw new ForbiddenError('Submitters cannot add comments');
  }
  const comment = await createComment(submissionId, req.user!.id, content, line_number);

  // Create notification for the submitter
  if (submission.submitter_id !== req.user!.id) {
    await createNotification(submission.submitter_id, `New comment on your submission "${submission.title}"`, 'comment');
    // Broadcast via WebSocket
    const wss = (global as any).wss;
    if (wss) {
      broadcastToUser(wss, submission.submitter_id, JSON.stringify({ type: 'notification', message: `New comment on your submission "${submission.title}"` }));
    }
  }

  res.status(201).json(comment);
};

export const getCommentsHandler = async (req: AuthRequest, res: Response) => {
  const submissionId = parseInt(req.params.id);
  const submission = await getSubmissionById(submissionId);
  const isMember = await isUserProjectMember(submission.project_id, req.user!.id);
  const isOwner = await isUserProjectOwner(submission.project_id, req.user!.id);
  if (!isMember && !isOwner) {
    throw new ForbiddenError('You must be a member of the project to view comments');
  }
  const comments = await getCommentsBySubmission(submissionId);
  res.json(comments);
};

export const updateCommentHandler = async (req: AuthRequest, res: Response) => {
  const commentId = parseInt(req.params.id);
  const { content } = req.body;
  const isAuthor = await isUserCommentAuthor(commentId, req.user!.id);
  if (!isAuthor) {
    throw new ForbiddenError('You can only update your own comments');
  }
  const updatedComment = await updateComment(commentId, content);
  res.json(updatedComment);
};

export const deleteCommentHandler = async (req: AuthRequest, res: Response) => {
  const commentId = parseInt(req.params.id);
  const isAuthor = await isUserCommentAuthor(commentId, req.user!.id);
  if (!isAuthor) {
    throw new ForbiddenError('You can only delete your own comments');
  }
  await deleteComment(commentId);
  res.status(204).send();
};
