import express from "express";
import dotenv from "dotenv";
import http from "http";
import applicationRoutes from "./routes/applicationRoutes";
import { connectToDatabase } from "./config/database";
import { errorHandler } from "./middleware/errorHandler";
import { createWebSocketServer } from "./websocket";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const startServer = async () => {
  await connectToDatabase();
  app.use('/api', applicationRoutes);

  // Global error handler
  app.use(errorHandler);

  const server = http.createServer(app);
  const wss = createWebSocketServer(server);

  // Make wss available globally for broadcasting
  (global as any).wss = wss;

  server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
};

startServer();
