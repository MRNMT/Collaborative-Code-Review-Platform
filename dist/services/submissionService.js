"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isUserSubmissionOwner = exports.deleteSubmission = exports.updateSubmissionStatus = exports.getSubmissionById = exports.getSubmissionsByProject = exports.createSubmission = void 0;
const db_1 = __importDefault(require("../db"));
const error_1 = require("../utils/error");
const createSubmission = async (projectId, submitterId, title, codeContent) => {
    const result = await db_1.default.query('INSERT INTO submissions (project_id, submitter_id, title, code_content) VALUES ($1, $2, $3, $4) RETURNING *', [projectId, submitterId, title, codeContent]);
    return result.rows[0];
};
exports.createSubmission = createSubmission;
const getSubmissionsByProject = async (projectId) => {
    const result = await db_1.default.query('SELECT * FROM submissions WHERE project_id = $1', [projectId]);
    return result.rows;
};
exports.getSubmissionsByProject = getSubmissionsByProject;
const getSubmissionById = async (id) => {
    const result = await db_1.default.query('SELECT * FROM submissions WHERE id = $1', [id]);
    if (result.rows.length === 0) {
        throw new error_1.NotFoundError('Submission not found');
    }
    return result.rows[0];
};
exports.getSubmissionById = getSubmissionById;
const updateSubmissionStatus = async (id, status) => {
    const result = await db_1.default.query('UPDATE submissions SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *', [status, id]);
    if (result.rows.length === 0) {
        throw new error_1.NotFoundError('Submission not found');
    }
    return result.rows[0];
};
exports.updateSubmissionStatus = updateSubmissionStatus;
const deleteSubmission = async (id) => {
    const result = await db_1.default.query('DELETE FROM submissions WHERE id = $1', [id]);
    if (result.rowCount === 0) {
        throw new error_1.NotFoundError('Submission not found');
    }
};
exports.deleteSubmission = deleteSubmission;
const isUserSubmissionOwner = async (submissionId, userId) => {
    const submission = await (0, exports.getSubmissionById)(submissionId);
    return submission.submitter_id === userId;
};
exports.isUserSubmissionOwner = isUserSubmissionOwner;
