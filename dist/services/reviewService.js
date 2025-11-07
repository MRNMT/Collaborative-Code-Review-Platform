"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestChanges = exports.approveSubmission = exports.getReviewsBySubmission = exports.createReview = void 0;
const db_1 = __importDefault(require("../db"));
const createReview = async (submissionId, reviewerId, action, comment) => {
    const result = await db_1.default.query('INSERT INTO reviews (submission_id, reviewer_id, action, comment) VALUES ($1, $2, $3, $4) RETURNING *', [submissionId, reviewerId, action, comment]);
    return result.rows[0];
};
exports.createReview = createReview;
const getReviewsBySubmission = async (submissionId) => {
    const result = await db_1.default.query('SELECT * FROM reviews WHERE submission_id = $1 ORDER BY created_at DESC', [submissionId]);
    return result.rows;
};
exports.getReviewsBySubmission = getReviewsBySubmission;
const approveSubmission = async (submissionId, reviewerId, comment) => {
    return await (0, exports.createReview)(submissionId, reviewerId, 'approved', comment);
};
exports.approveSubmission = approveSubmission;
const requestChanges = async (submissionId, reviewerId, comment) => {
    return await (0, exports.createReview)(submissionId, reviewerId, 'changes_requested', comment);
};
exports.requestChanges = requestChanges;
