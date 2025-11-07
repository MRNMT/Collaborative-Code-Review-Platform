"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authController_1 = require("../controllers/authController");
const userController_1 = require("../controllers/userController");
const projectController_1 = require("../controllers/projectController");
const submissionController_1 = require("../controllers/submissionController");
const commentController_1 = require("../controllers/commentController");
const notificationController_1 = require("../controllers/notificationController");
const statsController_1 = require("../controllers/statsController");
const auth_1 = require("../middleware/auth");
const validation_1 = require("../middleware/validation");
const router = express_1.default.Router();
// Example route for testing
router.get('/test', (req, res) => {
    res.json({ message: 'API is working!' });
});
// Sprint 2: Authentication & Users
router.post('/auth/register', validation_1.registerValidation, authController_1.register);
router.post('/auth/login', validation_1.loginValidation, authController_1.login);
router.get('/users/:id', auth_1.authenticateToken, validation_1.idParamValidation, userController_1.getUser);
router.put('/users/:id', auth_1.authenticateToken, validation_1.idParamValidation, userController_1.updateUserProfile);
router.delete('/users/:id', auth_1.authenticateToken, validation_1.idParamValidation, userController_1.deleteUserProfile);
// Sprint 3: Projects
router.post('/projects', auth_1.authenticateToken, validation_1.projectValidation, projectController_1.createProjectHandler);
router.get('/projects', auth_1.authenticateToken, projectController_1.getProjectsHandler);
router.post('/projects/:id/members', auth_1.authenticateToken, validation_1.idParamValidation, projectController_1.addProjectMemberHandler);
router.delete('/projects/:id/members/:userId', auth_1.authenticateToken, validation_1.idParamValidation, validation_1.userIdParamValidation, projectController_1.removeProjectMemberHandler);
// Sprint 4: Code Submissions
router.post('/submissions', auth_1.authenticateToken, validation_1.submissionValidation, submissionController_1.createSubmissionHandler);
router.get('/projects/:id/submissions', auth_1.authenticateToken, validation_1.idParamValidation, submissionController_1.getSubmissionsByProjectHandler);
router.get('/submissions/:id', auth_1.authenticateToken, validation_1.idParamValidation, submissionController_1.getSubmissionHandler);
router.patch('/submissions/:id/status', auth_1.authenticateToken, validation_1.idParamValidation, submissionController_1.updateSubmissionStatusHandler);
router.delete('/submissions/:id', auth_1.authenticateToken, validation_1.idParamValidation, submissionController_1.deleteSubmissionHandler);
// Sprint 5: Comments
router.post('/submissions/:id/comments', auth_1.authenticateToken, validation_1.idParamValidation, validation_1.commentValidation, commentController_1.addCommentHandler);
router.get('/submissions/:id/comments', auth_1.authenticateToken, validation_1.idParamValidation, commentController_1.getCommentsHandler);
router.put('/comments/:id', auth_1.authenticateToken, validation_1.idParamValidation, validation_1.commentValidation, commentController_1.updateCommentHandler);
router.delete('/comments/:id', auth_1.authenticateToken, validation_1.idParamValidation, commentController_1.deleteCommentHandler);
// Sprint 6: Review Workflow
router.post('/submissions/:id/approve', auth_1.authenticateToken, validation_1.idParamValidation, validation_1.reviewValidation, submissionController_1.approveSubmissionHandler);
router.post('/submissions/:id/request-changes', auth_1.authenticateToken, validation_1.idParamValidation, validation_1.reviewValidation, submissionController_1.requestChangesHandler);
router.get('/submissions/:id/reviews', auth_1.authenticateToken, validation_1.idParamValidation, submissionController_1.getReviewsHandler);
// Sprint 7: Notifications & Stats
router.get('/users/:id/notifications', auth_1.authenticateToken, validation_1.idParamValidation, notificationController_1.getUserNotifications);
router.get('/projects/:id/stats', auth_1.authenticateToken, validation_1.idParamValidation, statsController_1.getProjectStatsHandler);
// Add more routes here as needed for the collaborative code review platform
exports.default = router;
