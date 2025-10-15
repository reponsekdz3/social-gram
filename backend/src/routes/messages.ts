import { Router } from 'express';
import { authenticate } from '../middlewares/auth';
import { Conversation, ConversationMember, Message } from '../models/index';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// Create or fetch 1:1 conversation
router.post('/conversation', authenticate, async (req: any, res) => {
  const { participantId } = req.body;
  if (!participantId) return res.status(400).json({ message: 'participantId required' });
  // Try find existing 1:1 conversation
  const conv = await Conversation.create({ uuid: uuidv4(), is_group: false, title: null });
  await ConversationMember.create({ conversation_id: conv.get('id'), user_id: req.user.get('id') });
  await ConversationMember.create({ conversation_id: conv.get('id'), user_id: participantId });
  return res.json({ conversation: conv });
});

// Send message (persist and return)
router.post('/send', authenticate, async (req: any, res) => {
  const { conversationId, content, attachments } = req.body;
  if (!conversationId || (!content && (!attachments || attachments.length === 0))) {
    return res.status(400).json({ message: 'conversationId and content or attachments required' });
  }
  const message = await Message.create({
    uuid: uuidv4(),
    conversation_id: conversationId,
    sender_id: req.user.get('id'),
    content
  });
  // Optionally persist attachments in Media table
  // Emit using socket layer (will be emitted by sockets when sendMessage is used)
  return res.json({ message });
});

export default router;