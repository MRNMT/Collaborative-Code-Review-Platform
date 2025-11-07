"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUserProfile = exports.updateUserProfile = exports.getUser = void 0;
const userService_1 = require("../services/userService");
const error_1 = require("../utils/error");
const getUser = async (req, res) => {
    const user = await (0, userService_1.getUserById)(parseInt(req.params.id));
    res.json({ id: user.id, email: user.email, name: user.name, display_picture: user.display_picture, role: user.role, created_at: user.created_at });
};
exports.getUser = getUser;
const updateUserProfile = async (req, res) => {
    const userId = parseInt(req.params.id);
    if (req.user.id !== userId) {
        throw new error_1.ForbiddenError('You can only update your own profile');
    }
    const { name, display_picture } = req.body;
    const updatedUser = await (0, userService_1.updateUser)(userId, { name, display_picture });
    res.json({ id: updatedUser.id, email: updatedUser.email, name: updatedUser.name, display_picture: updatedUser.display_picture, role: updatedUser.role, created_at: updatedUser.created_at });
};
exports.updateUserProfile = updateUserProfile;
const deleteUserProfile = async (req, res) => {
    const userId = parseInt(req.params.id);
    if (req.user.id !== userId) {
        throw new error_1.ForbiddenError('You can only delete your own profile');
    }
    await (0, userService_1.deleteUser)(userId);
    res.status(204).send();
};
exports.deleteUserProfile = deleteUserProfile;
