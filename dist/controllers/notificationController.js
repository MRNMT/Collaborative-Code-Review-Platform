"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserNotifications = void 0;
const notificationService_1 = require("../services/notificationService");
const getUserNotifications = async (req, res) => {
    const notifications = await (0, notificationService_1.getNotificationsByUser)(req.user.id);
    res.json(notifications);
};
exports.getUserNotifications = getUserNotifications;
