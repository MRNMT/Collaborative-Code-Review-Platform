import WebSocket from 'ws';
import { IncomingMessage } from 'http';
import jwt from 'jsonwebtoken';
import { User } from './types';

interface ExtWebSocket extends WebSocket {
  user?: User;
}

export const createWebSocketServer = (server: any) => {
  const wss = new WebSocket.Server({ server });

  wss.on('connection', (ws: ExtWebSocket, request: IncomingMessage) => {
    const url = new URL(request.url!, `http://${request.headers.host}`);
    const token = url.searchParams.get('token');

    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as User;
        ws.user = decoded;
        console.log(`WebSocket connected for user: ${decoded.email}`);
      } catch (err) {
        ws.close(1008, 'Invalid token');
        return;
      }
    } else {
      ws.close(1008, 'Token required');
      return;
    }

    ws.on('message', (message: Buffer) => {
      console.log(`Received message from ${ws.user?.email}: ${message.toString()}`);
      // Handle incoming messages if needed
    });

    ws.on('close', () => {
      console.log(`WebSocket disconnected for user: ${ws.user?.email}`);
    });
  });

  return wss;
};

export const broadcastToUser = (wss: WebSocket.Server, userId: number, message: string) => {
  wss.clients.forEach((client: ExtWebSocket) => {
    if (client.user?.id === userId && client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
};
