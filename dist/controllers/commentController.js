"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCommentHandler = exports.updateCommentHandler = exports.getCommentsHandler = exports.addCommentHandler = void 0;
const commentService_1 = require("../services/commentService");
const submissionService_1 = require("../services/submissionService");
const projectService_1 = require("../services/projectService");
const notificationService_1 = require("../services/notificationService");
const websocket_1 = require("../websocket");
const error_1 = require("../utils/error");
const addCommentHandler = async (req, res) => {
    const submissionId = parseInt(req.params.id);
    const { content, line_number } = req.body;
    const submission = await (0, submissionService_1.getSubmissionById)(submissionId);
    const isMember = await (0, projectService_1.isUserProjectMember)(submission.project_id, req.user.id);
    const isOwner = await (0, projectService_1.isUserProjectOwner)(submission.project_id, req.user.id);
    if (!isMember && !isOwner) {
        throw new error_1.ForbiddenError('You must be a member of the project to comment');
    }
    if (req.user.role === 'submitter') {
        throw new error_1.ForbiddenError('Submitters cannot add comments');
    }
    const comment = await (0, commentService_1.createComment)(submissionId, req.user.id, content, line_number);
    // Create notification for the submitter
    if (submission.submitter_id !== req.user.id) {
        await (0, notificationService_1.createNotification)(submission.submitter_id, `New comment on your submission "${submission.title}"`, 'comment');
        // Broadcast via WebSocket
        const wss = global.wss;
        if (wss) {
            (0, websocket_1.broadcastToUser)(wss, submission.submitter_id, JSON.stringify({ type: 'notification', message: `New comment on your submission "${submission.title}"` }));
        }
    }
    res.status(201).json(comment);
};
exports.addCommentHandler = addCommentHandler;
const getCommentsHandler = async (req, res) => {
    const submissionId = parseInt(req.params.id);
    const submission = await (0, submissionService_1.getSubmissionById)(submissionId);
    const isMember = await (0, projectService_1.isUserProjectMember)(submission.project_id, req.user.id);
    const isOwner = await (0, projectService_1.isUserProjectOwner)(submission.project_id, req.user.id);
    if (!isMember && !isOwner) {
        throw new error_1.ForbiddenError('You must be a member of the project to view comments');
    }
    const comments = await (0, commentService_1.getCommentsBySubmission)(submissionId);
    res.json(comments);
};
exports.getCommentsHandler = getCommentsHandler;
const updateCommentHandler = async (req, res) => {
    const commentId = parseInt(req.params.id);
    const { content } = req.body;
    const isAuthor = await (0, commentService_1.isUserCommentAuthor)(commentId, req.user.id);
    if (!isAuthor) {
        throw new error_1.ForbiddenError('You can only update your own comments');
    }
    const updatedComment = await (0, commentService_1.updateComment)(commentId, content);
    res.json(updatedComment);
};
exports.updateCommentHandler = updateCommentHandler;
const deleteCommentHandler = async (req, res) => {
    const commentId = parseInt(req.params.id);
    const isAuthor = await (0, commentService_1.isUserCommentAuthor)(commentId, req.user.id);
    if (!isAuthor) {
        throw new error_1.ForbiddenError('You can only delete your own comments');
    }
    await (0, commentService_1.deleteComment)(commentId);
    res.status(204).send();
};
exports.deleteCommentHandler = deleteCommentHandler;
