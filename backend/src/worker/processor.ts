import { Worker, Queue, QueueScheduler } from 'bullmq';
import IORedis from 'ioredis';
import { spawn } from 'child_process';
const connection = new IORedis(process.env.REDIS_URL || 'redis://redis:6379');

const MEDIA_QUEUE = 'media-processing';
new QueueScheduler(MEDIA_QUEUE, { connection });
export const mediaQueue = new (require('bullmq').Queue)(MEDIA_QUEUE, { connection });

export const worker = new Worker(
  MEDIA_QUEUE,
  async job => {
    console.log(`Processing job ${job.id} ${job.name}`, job.data);
    if (job.name === 'transcode-video') {
      // job.data: { inputPath, outputPath }
      await new Promise((resolve, reject) => {
        const ff = spawn('ffmpeg', ['-i', job.data.inputPath, '-preset', 'fast', '-movflags', 'faststart', '-vf', 'scale=1280:-2', job.data.outputPath]);
        ff.on('close', code => (code === 0 ? resolve(null) : reject(new Error('ffmpeg failed ' + code))));
      });
    }
    // additional: generate thumbnails, webp stickers, audio normalization...
    return { ok: true };
  },
  { connection }
);

worker.on('completed', job => console.log('Job completed', job.id));
worker.on('failed', (job, err) => console.error('Job failed', job?.id, err));
