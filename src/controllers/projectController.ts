import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { createProject, getProjects, getProjectById, addProjectMember, removeProjectMember, getProjectMembers, isUserProjectOwner, isUserProjectMember } from '../services/projectService';
import { ForbiddenError } from '../utils/error';

export const createProjectHandler = async (req: AuthRequest, res: Response) => {
  const { name, description } = req.body;
  const project = await createProject(name, description, req.user!.id);
  res.status(201).json(project);
};

export const getProjectsHandler = async (req: AuthRequest, res: Response) => {
  const projects = await getProjects();
  res.json(projects);
};

export const addProjectMemberHandler = async (req: AuthRequest, res: Response) => {
  const projectId = parseInt(req.params.id);
  const { userId } = req.body;
  const isOwner = await isUserProjectOwner(projectId, req.user!.id);
  if (!isOwner) {
    throw new ForbiddenError('Only project owners can add members');
  }
  const member = await addProjectMember(projectId, userId, 'reviewer');
  res.status(201).json(member);
};

export const removeProjectMemberHandler = async (req: AuthRequest, res: Response) => {
  const projectId = parseInt(req.params.id);
  const userId = parseInt(req.params.userId);
  const isOwner = await isUserProjectOwner(projectId, req.user!.id);
  if (!isOwner) {
    throw new ForbiddenError('Only project owners can remove members');
  }
  await removeProjectMember(projectId, userId);
  res.status(204).send();
};
