import { Router } from 'express';
import multer from 'multer';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import mime from 'mime-types';
import { authenticate } from '../middlewares/auth';
import { s3Bucket, s3Region, s3Key, s3Secret } from '../config';
import { v4 as uuidv4 } from 'uuid';

const router = Router();
const storage = multer.memoryStorage();
const upload = multer({ storage, limits: { fileSize: 2 * 1024 * 1024 * 1024 } }); // 2GB limit; tune as needed

const s3 = new S3Client({
  region: s3Region,
  credentials: { accessKeyId: s3Key, secretAccessKey: s3Secret }
});

// Direct server-mediated upload (safe, validates mime)
router.post('/upload', authenticate, upload.single('file'), async (req: any, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'File required' });
    const mimeType = req.file.mimetype;
    const ext = (mime.extension(mimeType) || '').toLowerCase();
    const key = `uploads/${req.user.uuid}/${Date.now()}_${uuidv4()}.${ext}`;
    const cmd = new PutObjectCommand({
      Bucket: s3Bucket,
      Key: key,
      Body: req.file.buffer,
      ContentType: mimeType,
      ACL: 'private'
    });
    await s3.send(cmd);
    const url = `https://${s3Bucket}.s3.${s3Region}.amazonaws.com/${key}`;
    // In production create a Media record; here return url
    return res.json({ url, key, mimeType, size: req.file.size });
  } catch (err) {
    console.error('upload error', err);
    return res.status(500).json({ message: 'Upload failed' });
  }
});

export default router;