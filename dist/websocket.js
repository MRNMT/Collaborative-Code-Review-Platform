"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.broadcastToUser = exports.createWebSocketServer = void 0;
const ws_1 = __importDefault(require("ws"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const createWebSocketServer = (server) => {
    const wss = new ws_1.default.Server({ server });
    wss.on('connection', (ws, request) => {
        const url = new URL(request.url, `http://${request.headers.host}`);
        const token = url.searchParams.get('token');
        if (token) {
            try {
                const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
                ws.user = decoded;
                console.log(`WebSocket connected for user: ${decoded.email}`);
            }
            catch (err) {
                ws.close(1008, 'Invalid token');
                return;
            }
        }
        else {
            ws.close(1008, 'Token required');
            return;
        }
        ws.on('message', (message) => {
            console.log(`Received message from ${ws.user?.email}: ${message.toString()}`);
            // Handle incoming messages if needed
        });
        ws.on('close', () => {
            console.log(`WebSocket disconnected for user: ${ws.user?.email}`);
        });
    });
    return wss;
};
exports.createWebSocketServer = createWebSocketServer;
const broadcastToUser = (wss, userId, message) => {
    wss.clients.forEach((client) => {
        if (client.user?.id === userId && client.readyState === ws_1.default.OPEN) {
            client.send(message);
        }
    });
};
exports.broadcastToUser = broadcastToUser;
