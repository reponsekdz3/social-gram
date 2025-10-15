import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import { jwtSecret } from '../config';
import { Message, ConversationMember } from '../models/index';
import initWebRTCHandlers from './webrtc';

export function initSocketServer(server: any) {
  const io = new Server(server, {
    cors: { origin: true, credentials: true }
  });

  io.use((socket, next) => {
    const token = (socket.handshake.auth || {}).token;
    if (!token) return next(new Error('Authentication error'));
    try {
      const payload: any = jwt.verify(token, jwtSecret);
      (socket as any).userId = payload.id;
      return next();
    } catch (err) {
      return next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket: any) => {
    const userId = socket.userId;
    console.log('Socket connected userId=', userId);
    socket.join(`user:${userId}`);

    socket.on('joinConversation', ({ conversationId }) => {
      socket.join(`conversation:${conversationId}`);
    });

    // Legacy: allow clients to persist via REST then emit via socket sendMessage event
    socket.on('sendMessage', async (payload) => {
      // payload { conversationId, content, attachments }
      const message = await Message.create({
        conversation_id: payload.conversationId,
        sender_id: userId,
        content: payload.content
      });
      const full = await Message.findByPk(message.get('id'));
      io.to(`conversation:${payload.conversationId}`).emit('message', full);
      const members = await ConversationMember.findAll({ where: { conversation_id: payload.conversationId } });
      for (const m of members) {
        if (m.get('user_id') !== userId) {
          io.to(`user:${m.get('user_id')}`).emit('notification', { type: 'message', conversationId: payload.conversationId, messageId: message.get('id') });
        }
      }
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected userId=', userId);
    });
  });

  // Attach WebRTC signaling handlers
  initWebRTCHandlers(io);

  return io;
}