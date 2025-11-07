"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const error_1 = require("../utils/error");
const errorHandler = (err, req, res, next) => {
    if (err instanceof error_1.NotFoundError) {
        return res.status(404).json({ error: err.message });
    }
    if (err instanceof error_1.ForbiddenError) {
        return res.status(403).json({ error: err.message });
    }
    if (err instanceof error_1.BadRequestError) {
        return res.status(400).json({ error: err.message });
    }
    if (err instanceof error_1.UnauthorizedError) {
        return res.status(401).json({ error: err.message });
    }
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
};
exports.errorHandler = errorHandler;
