import { Server } from 'socket.io';

export default function initWebRTCHandlers(io: Server) {
  io.on('connection', (socket: any) => {
    const uid = socket.userId;

    socket.on('call:invite', ({ toUserId, conversationId, metadata }) => {
      io.to(`user:${toUserId}`).emit('call:incoming', { from: uid, conversationId, metadata });
    });

    socket.on('call:accept', ({ toUserId, conversationId }) => {
      io.to(`user:${toUserId}`).emit('call:accepted', { from: uid, conversationId });
    });

    socket.on('webrtc:offer', ({ toUserId, offer, conversationId }) => {
      io.to(`user:${toUserId}`).emit('webrtc:offer', { from: uid, offer, conversationId });
    });

    socket.on('webrtc:answer', ({ toUserId, answer, conversationId }) => {
      io.to(`user:${toUserId}`).emit('webrtc:answer', { from: uid, answer, conversationId });
    });

    socket.on('webrtc:ice-candidate', ({ toUserId, candidate, conversationId }) => {
      io.to(`user:${toUserId}`).emit('webrtc:ice-candidate', { from: uid, candidate, conversationId });
    });
  });
}