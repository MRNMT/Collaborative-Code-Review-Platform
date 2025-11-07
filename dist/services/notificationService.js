"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNotificationsByUser = exports.createNotification = void 0;
const db_1 = __importDefault(require("../db"));
const createNotification = async (userId, message, type) => {
    const result = await db_1.default.query('INSERT INTO notifications (user_id, message, type) VALUES ($1, $2, $3) RETURNING *', [userId, message, type]);
    return result.rows[0];
};
exports.createNotification = createNotification;
const getNotificationsByUser = async (userId) => {
    const result = await db_1.default.query('SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
    return result.rows;
};
exports.getNotificationsByUser = getNotificationsByUser;
