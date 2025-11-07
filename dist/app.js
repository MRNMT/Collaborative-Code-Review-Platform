"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const http_1 = __importDefault(require("http"));
const applicationRoutes_1 = __importDefault(require("./routes/applicationRoutes"));
const database_1 = require("./config/database");
const errorHandler_1 = require("./middleware/errorHandler");
const websocket_1 = require("./websocket");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
app.use(express_1.default.json());
const startServer = async () => {
    await (0, database_1.connectToDatabase)();
    app.use('/api', applicationRoutes_1.default);
    // Global error handler
    app.use(errorHandler_1.errorHandler);
    const server = http_1.default.createServer(app);
    const wss = (0, websocket_1.createWebSocketServer)(server);
    // Make wss available globally for broadcasting
    global.wss = wss;
    server.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
};
startServer();
