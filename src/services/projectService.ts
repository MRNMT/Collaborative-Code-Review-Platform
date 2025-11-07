import { query } from '../config/database';
import { Project, ProjectMember } from '../types';
import { NotFoundError, ForbiddenError } from '../utils/error';

export const createProject = async (name: string, description: string | undefined, ownerId: number): Promise<Project> => {
  const result = await query(
    'INSERT INTO projects (name, description, owner_id) VALUES ($1, $2, $3) RETURNING *',
    [name, description, ownerId]
  );
  return result.rows[0];
};

export const getProjects = async (): Promise<Project[]> => {
  const result = await query('SELECT * FROM projects');
  return result.rows;
};

export const getProjectById = async (id: number): Promise<Project> => {
  const result = await query('SELECT * FROM projects WHERE id = $1', [id]);
  if (result.rows.length === 0) {
    throw new NotFoundError('Project not found');
  }
  return result.rows[0];
};

export const addProjectMember = async (projectId: number, userId: number, role: 'reviewer' = 'reviewer'): Promise<ProjectMember> => {
  const result = await query(
    'INSERT INTO project_members (project_id, user_id, role) VALUES ($1, $2, $3) RETURNING *',
    [projectId, userId, role]
  );
  return result.rows[0];
};

export const removeProjectMember = async (projectId: number, userId: number): Promise<void> => {
  const result = await query('DELETE FROM project_members WHERE project_id = $1 AND user_id = $2', [projectId, userId]);
  if (result.rowCount === 0) {
    throw new NotFoundError('Project member not found');
  }
};

export const getProjectMembers = async (projectId: number): Promise<ProjectMember[]> => {
  const result = await query('SELECT * FROM project_members WHERE project_id = $1', [projectId]);
  return result.rows;
};

export const isUserProjectOwner = async (projectId: number, userId: number): Promise<boolean> => {
  const project = await getProjectById(projectId);
  return project.owner_id === userId;
};

export const isUserProjectMember = async (projectId: number, userId: number): Promise<boolean> => {
  const result = await query('SELECT 1 FROM project_members WHERE project_id = $1 AND user_id = $2', [projectId, userId]);
  return result.rows.length > 0;
};
