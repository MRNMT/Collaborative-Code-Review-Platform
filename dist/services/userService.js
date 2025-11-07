"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUserByEmail = exports.getUserById = exports.createUser = void 0;
const db_1 = __importDefault(require("../db"));
const error_1 = require("../utils/error");
const createUser = async (email, passwordHash, name, role = 'submitter') => {
    const result = await db_1.default.query('INSERT INTO users (email, password_hash, name, role) VALUES ($1, $2, $3, $4) RETURNING *', [email, passwordHash, name, role]);
    return result.rows[0];
};
exports.createUser = createUser;
const getUserById = async (id) => {
    const result = await db_1.default.query('SELECT * FROM users WHERE id = $1', [id]);
    if (result.rows.length === 0) {
        throw new error_1.NotFoundError('User not found');
    }
    return result.rows[0];
};
exports.getUserById = getUserById;
const getUserByEmail = async (email) => {
    const result = await db_1.default.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0] || null;
};
exports.getUserByEmail = getUserByEmail;
const updateUser = async (id, updates) => {
    const fields = [];
    const values = [];
    let paramIndex = 1;
    if (updates.name !== undefined) {
        fields.push(`name = $${paramIndex++}`);
        values.push(updates.name);
    }
    if (updates.display_picture !== undefined) {
        fields.push(`display_picture = $${paramIndex++}`);
        values.push(updates.display_picture);
    }
    if (fields.length === 0) {
        return await (0, exports.getUserById)(id);
    }
    values.push(id);
    const query = `UPDATE users SET ${fields.join(', ')} WHERE id = $${paramIndex} RETURNING *`;
    const result = await db_1.default.query(query, values);
    if (result.rows.length === 0) {
        throw new error_1.NotFoundError('User not found');
    }
    return result.rows[0];
};
exports.updateUser = updateUser;
const deleteUser = async (id) => {
    const result = await db_1.default.query('DELETE FROM users WHERE id = $1', [id]);
    if (result.rowCount === 0) {
        throw new error_1.NotFoundError('User not found');
    }
};
exports.deleteUser = deleteUser;
