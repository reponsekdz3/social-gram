import 'dotenv/config';
import http from 'http';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { initDb } from './models/index';
import { initSocketServer } from './sockets';
import authRoutes from './routes/auth';
import uploadRoutes from './routes/uploads';
import postRoutes from './routes/posts';
import userRoutes from './routes/users';
import messageRoutes from './routes/messages';
import notificationRoutes from './routes/notifications';
import { initWorkers } from './worker/runner';

const app = express();
app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '30mb' }));
app.use(express.urlencoded({ extended: true }));

app.use(
  rateLimit({
    windowMs: 60 * 1000,
    max: 200
  })
);

// Health
app.get('/health', (_, res) => res.json({ ok: true }));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/uploads', uploadRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/users', userRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/notifications', notificationRoutes);

const server = http.createServer(app);
const port = Number(process.env.PORT || 4000);

(async () => {
  await initDb();
  const io = initSocketServer(server); // returns socket.io server instance attached
  initWorkers();
  server.listen(port, () => {
    console.log(`Backend listening on http://0.0.0.0:${port}`);
  });
})();
