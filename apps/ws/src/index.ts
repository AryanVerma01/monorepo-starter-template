import WebSocket, { Server as WebSocketServer } from 'ws';
import "dotenv/config";
import { prisma } from "@repo/db/prisma";

const PORT = process.env.PORT || 8080;
const wss = new WebSocketServer({ port: parseInt(PORT as string) });

wss.on('connection', function connection(ws: WebSocket) {
  console.log("New client connected");

  ws.on('error', console.error);

  ws.on('message', function message(data: any) {
    console.log('received: %s', data);
    ws.send(`Echo: ${data}`);
  });

  ws.on('close', function close() {
    console.log('Client disconnected');
  });

  ws.send('Welcome to WebSocket server!');
});

console.log(`WebSocket Server started on port ${PORT}`);