"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeProjectMemberHandler = exports.addProjectMemberHandler = exports.getProjectsHandler = exports.createProjectHandler = void 0;
const projectService_1 = require("../services/projectService");
const error_1 = require("../utils/error");
const createProjectHandler = async (req, res) => {
    const { name, description } = req.body;
    const project = await (0, projectService_1.createProject)(name, description, req.user.id);
    res.status(201).json(project);
};
exports.createProjectHandler = createProjectHandler;
const getProjectsHandler = async (req, res) => {
    const projects = await (0, projectService_1.getProjects)();
    res.json(projects);
};
exports.getProjectsHandler = getProjectsHandler;
const addProjectMemberHandler = async (req, res) => {
    const projectId = parseInt(req.params.id);
    const { userId } = req.body;
    const isOwner = await (0, projectService_1.isUserProjectOwner)(projectId, req.user.id);
    if (!isOwner) {
        throw new error_1.ForbiddenError('Only project owners can add members');
    }
    const member = await (0, projectService_1.addProjectMember)(projectId, userId, 'reviewer');
    res.status(201).json(member);
};
exports.addProjectMemberHandler = addProjectMemberHandler;
const removeProjectMemberHandler = async (req, res) => {
    const projectId = parseInt(req.params.id);
    const userId = parseInt(req.params.userId);
    const isOwner = await (0, projectService_1.isUserProjectOwner)(projectId, req.user.id);
    if (!isOwner) {
        throw new error_1.ForbiddenError('Only project owners can remove members');
    }
    await (0, projectService_1.removeProjectMember)(projectId, userId);
    res.status(204).send();
};
exports.removeProjectMemberHandler = removeProjectMemberHandler;
