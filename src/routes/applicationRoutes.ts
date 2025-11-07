import express from 'express';
import { Router } from 'express';
import { register, login } from '../controllers/authController';
import { getUser, updateUserProfile, deleteUserProfile } from '../controllers/userController';
import { createProjectHandler, getProjectsHandler, addProjectMemberHandler, removeProjectMemberHandler } from '../controllers/projectController';
import { createSubmissionHandler, getSubmissionsByProjectHandler, getSubmissionHandler, updateSubmissionStatusHandler, deleteSubmissionHandler, approveSubmissionHandler, requestChangesHandler, getReviewsHandler } from '../controllers/submissionController';
import { addCommentHandler, getCommentsHandler, updateCommentHandler, deleteCommentHandler } from '../controllers/commentController';
import { getUserNotifications } from '../controllers/notificationController';
import { getProjectStatsHandler } from '../controllers/statsController';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { registerValidation, loginValidation, idParamValidation, projectValidation, userIdParamValidation, submissionValidation, commentValidation, reviewValidation } from '../middleware/validation';

const router: Router = express.Router();

// Example route for testing
router.get('/test', (req, res) => {
  res.json({ message: 'API is working!' });
});

// Sprint 2: Authentication & Users
router.post('/auth/register', registerValidation, register);
router.post('/auth/login', loginValidation, login);
router.get('/users/:id', authenticateToken, idParamValidation, getUser);
router.put('/users/:id', authenticateToken, idParamValidation, updateUserProfile);
router.delete('/users/:id', authenticateToken, idParamValidation, deleteUserProfile);

// Sprint 3: Projects
router.post('/projects', authenticateToken, projectValidation, createProjectHandler);
router.get('/projects', authenticateToken, getProjectsHandler);
router.post('/projects/:id/members', authenticateToken, idParamValidation, addProjectMemberHandler);
router.delete('/projects/:id/members/:userId', authenticateToken, idParamValidation, userIdParamValidation, removeProjectMemberHandler);

// Sprint 4: Code Submissions
router.post('/submissions', authenticateToken, submissionValidation, createSubmissionHandler);
router.get('/projects/:id/submissions', authenticateToken, idParamValidation, getSubmissionsByProjectHandler);
router.get('/submissions/:id', authenticateToken, idParamValidation, getSubmissionHandler);
router.patch('/submissions/:id/status', authenticateToken, idParamValidation, updateSubmissionStatusHandler);
router.delete('/submissions/:id', authenticateToken, idParamValidation, deleteSubmissionHandler);

// Sprint 5: Comments
router.post('/submissions/:id/comments', authenticateToken, idParamValidation, commentValidation, addCommentHandler);
router.get('/submissions/:id/comments', authenticateToken, idParamValidation, getCommentsHandler);
router.put('/comments/:id', authenticateToken, idParamValidation, commentValidation, updateCommentHandler);
router.delete('/comments/:id', authenticateToken, idParamValidation, deleteCommentHandler);

// Sprint 6: Review Workflow
router.post('/submissions/:id/approve', authenticateToken, idParamValidation, reviewValidation, approveSubmissionHandler);
router.post('/submissions/:id/request-changes', authenticateToken, idParamValidation, reviewValidation, requestChangesHandler);
router.get('/submissions/:id/reviews', authenticateToken, idParamValidation, getReviewsHandler);

// Sprint 7: Notifications & Stats
router.get('/users/:id/notifications', authenticateToken, idParamValidation, getUserNotifications);
router.get('/projects/:id/stats', authenticateToken, idParamValidation, getProjectStatsHandler);



export default router;
