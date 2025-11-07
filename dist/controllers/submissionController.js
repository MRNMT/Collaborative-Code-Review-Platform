"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getReviewsHandler = exports.requestChangesHandler = exports.approveSubmissionHandler = exports.deleteSubmissionHandler = exports.updateSubmissionStatusHandler = exports.getSubmissionHandler = exports.getSubmissionsByProjectHandler = exports.createSubmissionHandler = void 0;
const submissionService_1 = require("../services/submissionService");
const projectService_1 = require("../services/projectService");
const reviewService_1 = require("../services/reviewService");
const notificationService_1 = require("../services/notificationService");
const websocket_1 = require("../websocket");
const error_1 = require("../utils/error");
const createSubmissionHandler = async (req, res) => {
    const { project_id, title, code_content } = req.body;
    const isMember = await (0, projectService_1.isUserProjectMember)(project_id, req.user.id);
    const isOwner = await (0, projectService_1.isUserProjectOwner)(project_id, req.user.id);
    if (!isMember && !isOwner) {
        throw new error_1.ForbiddenError('You must be a member of the project to create submissions');
    }
    const submission = await (0, submissionService_1.createSubmission)(project_id, req.user.id, title, code_content);
    res.status(201).json(submission);
};
exports.createSubmissionHandler = createSubmissionHandler;
const getSubmissionsByProjectHandler = async (req, res) => {
    const projectId = parseInt(req.params.id);
    const isMember = await (0, projectService_1.isUserProjectMember)(projectId, req.user.id);
    const isOwner = await (0, projectService_1.isUserProjectOwner)(projectId, req.user.id);
    if (!isMember && !isOwner) {
        throw new error_1.ForbiddenError('You must be a member of the project to view submissions');
    }
    const submissions = await (0, submissionService_1.getSubmissionsByProject)(projectId);
    res.json(submissions);
};
exports.getSubmissionsByProjectHandler = getSubmissionsByProjectHandler;
const getSubmissionHandler = async (req, res) => {
    const submission = await (0, submissionService_1.getSubmissionById)(parseInt(req.params.id));
    const isMember = await (0, projectService_1.isUserProjectMember)(submission.project_id, req.user.id);
    const isOwner = await (0, projectService_1.isUserProjectOwner)(submission.project_id, req.user.id);
    if (!isMember && !isOwner) {
        throw new error_1.ForbiddenError('You must be a member of the project to view this submission');
    }
    res.json(submission);
};
exports.getSubmissionHandler = getSubmissionHandler;
const updateSubmissionStatusHandler = async (req, res) => {
    const submissionId = parseInt(req.params.id);
    const { status } = req.body;
    const submission = await (0, submissionService_1.getSubmissionById)(submissionId);
    const isMember = await (0, projectService_1.isUserProjectMember)(submission.project_id, req.user.id);
    const isOwner = await (0, projectService_1.isUserProjectOwner)(submission.project_id, req.user.id);
    if (!isMember && !isOwner) {
        throw new error_1.ForbiddenError('You must be a member of the project to update submission status');
    }
    const updatedSubmission = await (0, submissionService_1.updateSubmissionStatus)(submissionId, status);
    res.json(updatedSubmission);
};
exports.updateSubmissionStatusHandler = updateSubmissionStatusHandler;
const deleteSubmissionHandler = async (req, res) => {
    const submissionId = parseInt(req.params.id);
    const isOwner = await (0, submissionService_1.isUserSubmissionOwner)(submissionId, req.user.id);
    if (!isOwner) {
        throw new error_1.ForbiddenError('Only the submitter can delete the submission');
    }
    await (0, submissionService_1.deleteSubmission)(submissionId);
    res.status(204).send();
};
exports.deleteSubmissionHandler = deleteSubmissionHandler;
const approveSubmissionHandler = async (req, res) => {
    const submissionId = parseInt(req.params.id);
    const { comment } = req.body;
    const submission = await (0, submissionService_1.getSubmissionById)(submissionId);
    const isMember = await (0, projectService_1.isUserProjectMember)(submission.project_id, req.user.id);
    const isOwner = await (0, projectService_1.isUserProjectOwner)(submission.project_id, req.user.id);
    if (!isMember && !isOwner) {
        throw new error_1.ForbiddenError('You must be a member of the project to approve submissions');
    }
    const review = await (0, reviewService_1.approveSubmission)(submissionId, req.user.id, comment);
    await (0, submissionService_1.updateSubmissionStatus)(submissionId, 'approved');
    // Create notification for the submitter
    if (submission.submitter_id !== req.user.id) {
        await (0, notificationService_1.createNotification)(submission.submitter_id, `Your submission "${submission.title}" has been approved`, 'review');
        // Broadcast via WebSocket
        const wss = global.wss;
        if (wss) {
            (0, websocket_1.broadcastToUser)(wss, submission.submitter_id, JSON.stringify({ type: 'notification', message: `Your submission "${submission.title}" has been approved` }));
        }
    }
    res.status(201).json(review);
};
exports.approveSubmissionHandler = approveSubmissionHandler;
const requestChangesHandler = async (req, res) => {
    const submissionId = parseInt(req.params.id);
    const { comment } = req.body;
    const submission = await (0, submissionService_1.getSubmissionById)(submissionId);
    const isMember = await (0, projectService_1.isUserProjectMember)(submission.project_id, req.user.id);
    const isOwner = await (0, projectService_1.isUserProjectOwner)(submission.project_id, req.user.id);
    if (!isMember && !isOwner) {
        throw new error_1.ForbiddenError('You must be a member of the project to request changes');
    }
    const review = await (0, reviewService_1.requestChanges)(submissionId, req.user.id, comment);
    await (0, submissionService_1.updateSubmissionStatus)(submissionId, 'changes_requested');
    // Create notification for the submitter
    if (submission.submitter_id !== req.user.id) {
        await (0, notificationService_1.createNotification)(submission.submitter_id, `Changes requested for your submission "${submission.title}"`, 'review');
        // Broadcast via WebSocket
        const wss = global.wss;
        if (wss) {
            (0, websocket_1.broadcastToUser)(wss, submission.submitter_id, JSON.stringify({ type: 'notification', message: `Changes requested for your submission "${submission.title}"` }));
        }
    }
    res.status(201).json(review);
};
exports.requestChangesHandler = requestChangesHandler;
const getReviewsHandler = async (req, res) => {
    const submissionId = parseInt(req.params.id);
    const submission = await (0, submissionService_1.getSubmissionById)(submissionId);
    const isMember = await (0, projectService_1.isUserProjectMember)(submission.project_id, req.user.id);
    const isOwner = await (0, projectService_1.isUserProjectOwner)(submission.project_id, req.user.id);
    if (!isMember && !isOwner) {
        throw new error_1.ForbiddenError('You must be a member of the project to view reviews');
    }
    const reviews = await (0, reviewService_1.getReviewsBySubmission)(submissionId);
    res.json(reviews);
};
exports.getReviewsHandler = getReviewsHandler;
