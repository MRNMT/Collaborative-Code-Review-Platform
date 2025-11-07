"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isUserProjectMember = exports.isUserProjectOwner = exports.getProjectMembers = exports.removeProjectMember = exports.addProjectMember = exports.getProjectById = exports.getProjects = exports.createProject = void 0;
const db_1 = __importDefault(require("../db"));
const error_1 = require("../utils/error");
const createProject = async (name, description, ownerId) => {
    const result = await db_1.default.query('INSERT INTO projects (name, description, owner_id) VALUES ($1, $2, $3) RETURNING *', [name, description, ownerId]);
    return result.rows[0];
};
exports.createProject = createProject;
const getProjects = async () => {
    const result = await db_1.default.query('SELECT * FROM projects');
    return result.rows;
};
exports.getProjects = getProjects;
const getProjectById = async (id) => {
    const result = await db_1.default.query('SELECT * FROM projects WHERE id = $1', [id]);
    if (result.rows.length === 0) {
        throw new error_1.NotFoundError('Project not found');
    }
    return result.rows[0];
};
exports.getProjectById = getProjectById;
const addProjectMember = async (projectId, userId, role = 'reviewer') => {
    const result = await db_1.default.query('INSERT INTO project_members (project_id, user_id, role) VALUES ($1, $2, $3) RETURNING *', [projectId, userId, role]);
    return result.rows[0];
};
exports.addProjectMember = addProjectMember;
const removeProjectMember = async (projectId, userId) => {
    const result = await db_1.default.query('DELETE FROM project_members WHERE project_id = $1 AND user_id = $2', [projectId, userId]);
    if (result.rowCount === 0) {
        throw new error_1.NotFoundError('Project member not found');
    }
};
exports.removeProjectMember = removeProjectMember;
const getProjectMembers = async (projectId) => {
    const result = await db_1.default.query('SELECT * FROM project_members WHERE project_id = $1', [projectId]);
    return result.rows;
};
exports.getProjectMembers = getProjectMembers;
const isUserProjectOwner = async (projectId, userId) => {
    const project = await (0, exports.getProjectById)(projectId);
    return project.owner_id === userId;
};
exports.isUserProjectOwner = isUserProjectOwner;
const isUserProjectMember = async (projectId, userId) => {
    const result = await db_1.default.query('SELECT 1 FROM project_members WHERE project_id = $1 AND user_id = $2', [projectId, userId]);
    return result.rows.length > 0;
};
exports.isUserProjectMember = isUserProjectMember;
