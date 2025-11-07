"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isUserCommentAuthor = exports.deleteComment = exports.updateComment = exports.getCommentById = exports.getCommentsBySubmission = exports.createComment = void 0;
const db_1 = __importDefault(require("../db"));
const error_1 = require("../utils/error");
const createComment = async (submissionId, userId, content, lineNumber) => {
    const result = await db_1.default.query('INSERT INTO comments (submission_id, user_id, content, line_number) VALUES ($1, $2, $3, $4) RETURNING *', [submissionId, userId, content, lineNumber]);
    return result.rows[0];
};
exports.createComment = createComment;
const getCommentsBySubmission = async (submissionId) => {
    const result = await db_1.default.query('SELECT * FROM comments WHERE submission_id = $1 ORDER BY created_at ASC', [submissionId]);
    return result.rows;
};
exports.getCommentsBySubmission = getCommentsBySubmission;
const getCommentById = async (id) => {
    const result = await db_1.default.query('SELECT * FROM comments WHERE id = $1', [id]);
    if (result.rows.length === 0) {
        throw new error_1.NotFoundError('Comment not found');
    }
    return result.rows[0];
};
exports.getCommentById = getCommentById;
const updateComment = async (id, content) => {
    const result = await db_1.default.query('UPDATE comments SET content = $1 WHERE id = $2 RETURNING *', [content, id]);
    if (result.rows.length === 0) {
        throw new error_1.NotFoundError('Comment not found');
    }
    return result.rows[0];
};
exports.updateComment = updateComment;
const deleteComment = async (id) => {
    const result = await db_1.default.query('DELETE FROM comments WHERE id = $1', [id]);
    if (result.rowCount === 0) {
        throw new error_1.NotFoundError('Comment not found');
    }
};
exports.deleteComment = deleteComment;
const isUserCommentAuthor = async (commentId, userId) => {
    const comment = await (0, exports.getCommentById)(commentId);
    return comment.user_id === userId;
};
exports.isUserCommentAuthor = isUserCommentAuthor;
