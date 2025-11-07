"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const userService_1 = require("../services/userService");
const authService_1 = require("../services/authService");
const error_1 = require("../utils/error");
const register = async (req, res) => {
    const { email, password, name } = req.body;
    const existingUser = await (0, userService_1.getUserByEmail)(email);
    if (existingUser) {
        throw new error_1.BadRequestError('Email already in use');
    }
    const passwordHash = await (0, authService_1.hashPassword)(password);
    const user = await (0, userService_1.createUser)(email, passwordHash, name);
    const token = (0, authService_1.generateToken)(user);
    res.status(201).json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
};
exports.register = register;
const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await (0, userService_1.getUserByEmail)(email);
    if (!user || !(await (0, authService_1.verifyPassword)(password, user.password_hash))) {
        throw new error_1.BadRequestError('Invalid credentials');
    }
    const token = (0, authService_1.generateToken)(user);
    res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
};
exports.login = login;
