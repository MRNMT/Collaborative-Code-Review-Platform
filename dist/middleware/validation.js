"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userIdParamValidation = exports.submissionIdParamValidation = exports.projectIdParamValidation = exports.idParamValidation = exports.reviewValidation = exports.commentValidation = exports.submissionValidation = exports.projectValidation = exports.loginValidation = exports.registerValidation = exports.handleValidationErrors = void 0;
const express_validator_1 = require("express-validator");
const error_1 = require("../utils/error");
const handleValidationErrors = (req, res, next) => {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        throw new error_1.BadRequestError(errors.array().map(err => err.msg).join(', '));
    }
    next();
};
exports.handleValidationErrors = handleValidationErrors;
exports.registerValidation = [
    (0, express_validator_1.body)('email').isEmail().normalizeEmail(),
    (0, express_validator_1.body)('password').isLength({ min: 6 }),
    (0, express_validator_1.body)('name').trim().isLength({ min: 1 }),
    exports.handleValidationErrors,
];
exports.loginValidation = [
    (0, express_validator_1.body)('email').isEmail().normalizeEmail(),
    (0, express_validator_1.body)('password').exists(),
    exports.handleValidationErrors,
];
exports.projectValidation = [
    (0, express_validator_1.body)('name').trim().isLength({ min: 1 }),
    (0, express_validator_1.body)('description').optional().trim(),
    exports.handleValidationErrors,
];
exports.submissionValidation = [
    (0, express_validator_1.body)('project_id').isInt(),
    (0, express_validator_1.body)('title').trim().isLength({ min: 1 }),
    (0, express_validator_1.body)('code_content').trim().isLength({ min: 1 }),
    exports.handleValidationErrors,
];
exports.commentValidation = [
    (0, express_validator_1.body)('content').trim().isLength({ min: 1 }),
    (0, express_validator_1.body)('line_number').optional().isInt({ min: 1 }),
    exports.handleValidationErrors,
];
exports.reviewValidation = [
    (0, express_validator_1.body)('comment').optional().trim(),
    exports.handleValidationErrors,
];
exports.idParamValidation = [
    (0, express_validator_1.param)('id').isInt(),
    exports.handleValidationErrors,
];
exports.projectIdParamValidation = [
    (0, express_validator_1.param)('project_id').isInt(),
    exports.handleValidationErrors,
];
exports.submissionIdParamValidation = [
    (0, express_validator_1.param)('submission_id').isInt(),
    exports.handleValidationErrors,
];
exports.userIdParamValidation = [
    (0, express_validator_1.param)('user_id').isInt(),
    exports.handleValidationErrors,
];
