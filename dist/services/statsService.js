"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProjectStats = void 0;
const db_1 = __importDefault(require("../db"));
const getProjectStats = async (projectId) => {
    // Total submissions
    const totalSubmissionsResult = await db_1.default.query('SELECT COUNT(*) as count FROM submissions WHERE project_id = $1', [projectId]);
    const total_submissions = parseInt(totalSubmissionsResult.rows[0].count);
    // Approved submissions
    const approvedResult = await db_1.default.query("SELECT COUNT(*) as count FROM submissions WHERE project_id = $1 AND status = 'approved'", [projectId]);
    const approved_submissions = parseInt(approvedResult.rows[0].count);
    // Rejected submissions (changes_requested)
    const rejectedResult = await db_1.default.query("SELECT COUNT(*) as count FROM submissions WHERE project_id = $1 AND status = 'changes_requested'", [projectId]);
    const rejected_submissions = parseInt(rejectedResult.rows[0].count);
    // Average review time (in days, from created_at to updated_at for approved/rejected)
    const avgTimeResult = await db_1.default.query("SELECT AVG(EXTRACT(EPOCH FROM (updated_at - created_at))/86400) as avg_time FROM submissions WHERE project_id = $1 AND status IN ('approved', 'changes_requested')", [projectId]);
    const avg_review_time = parseFloat(avgTimeResult.rows[0].avg_time) || 0;
    // Active reviewers (users who have reviewed in this project)
    const activeReviewersResult = await db_1.default.query('SELECT COUNT(DISTINCT r.reviewer_id) as count FROM reviews r JOIN submissions s ON r.submission_id = s.id WHERE s.project_id = $1', [projectId]);
    const active_reviewers = parseInt(activeReviewersResult.rows[0].count);
    // Submission with most comments
    const mostCommentsResult = await db_1.default.query('SELECT s.id, COUNT(c.id) as comment_count FROM submissions s LEFT JOIN comments c ON s.id = c.submission_id WHERE s.project_id = $1 GROUP BY s.id ORDER BY comment_count DESC LIMIT 1', [projectId]);
    const submission_with_most_comments = mostCommentsResult.rows.length > 0 ? parseInt(mostCommentsResult.rows[0].comment_count) : 0;
    return {
        total_submissions,
        approved_submissions,
        rejected_submissions,
        avg_review_time,
        active_reviewers,
        submission_with_most_comments,
    };
};
exports.getProjectStats = getProjectStats;
