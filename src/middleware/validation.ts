import { body, param, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';
import { BadRequestError } from '../utils/error';

export const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new BadRequestError(errors.array().map(err => err.msg).join(', '));
  }
  next();
};

export const registerValidation = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('name').trim().isLength({ min: 1 }),
  handleValidationErrors,
];

export const loginValidation = [
  body('email').isEmail().normalizeEmail(),
  body('password').exists(),
  handleValidationErrors,
];

export const projectValidation = [
  body('name').trim().isLength({ min: 1 }),
  body('description').optional().trim(),
  handleValidationErrors,
];

export const submissionValidation = [
  body('project_id').isInt(),
  body('title').trim().isLength({ min: 1 }),
  body('code_content').trim().isLength({ min: 1 }),
  handleValidationErrors,
];

export const commentValidation = [
  body('content').trim().isLength({ min: 1 }),
  body('line_number').optional().isInt({ min: 1 }),
  handleValidationErrors,
];

export const reviewValidation = [
  body('comment').optional().trim(),
  handleValidationErrors,
];

export const idParamValidation = [
  param('id').isInt(),
  handleValidationErrors,
];

export const projectIdParamValidation = [
  param('project_id').isInt(),
  handleValidationErrors,
];

export const submissionIdParamValidation = [
  param('submission_id').isInt(),
  handleValidationErrors,
];

export const userIdParamValidation = [
  param('user_id').isInt(),
  handleValidationErrors,
];
