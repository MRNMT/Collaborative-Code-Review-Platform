import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { getProjectStats } from '../services/statsService';
import { isUserProjectMember, isUserProjectOwner } from '../services/projectService';
import { ForbiddenError } from '../utils/error';

export const getProjectStatsHandler = async (req: AuthRequest, res: Response) => {
  const projectId = parseInt(req.params.id);
  const isMember = await isUserProjectMember(projectId, req.user!.id);
  const isOwner = await isUserProjectOwner(projectId, req.user!.id);
  if (!isMember && !isOwner) {
    throw new ForbiddenError('You must be a member of the project to view stats');
  }
  const stats = await getProjectStats(projectId);
  res.json(stats);
};
