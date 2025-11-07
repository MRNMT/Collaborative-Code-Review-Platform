"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProjectStatsHandler = void 0;
const statsService_1 = require("../services/statsService");
const projectService_1 = require("../services/projectService");
const error_1 = require("../utils/error");
const getProjectStatsHandler = async (req, res) => {
    const projectId = parseInt(req.params.id);
    const isMember = await (0, projectService_1.isUserProjectMember)(projectId, req.user.id);
    const isOwner = await (0, projectService_1.isUserProjectOwner)(projectId, req.user.id);
    if (!isMember && !isOwner) {
        throw new error_1.ForbiddenError('You must be a member of the project to view stats');
    }
    const stats = await (0, statsService_1.getProjectStats)(projectId);
    res.json(stats);
};
exports.getProjectStatsHandler = getProjectStatsHandler;
