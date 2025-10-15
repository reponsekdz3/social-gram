export const jwtSecret = process.env.JWT_SECRET || 'replace_me';
export const jwtExpiresIn = process.env.JWT_EXPIRES_IN || '7d';
export const s3Bucket = process.env.S3_BUCKET || '';
export const s3Region = process.env.S3_REGION || '';
export const s3Key = process.env.S3_KEY || '';
export const s3Secret = process.env.S3_SECRET || '';
export const redisUrl = process.env.REDIS_URL || 'redis://redis:6379';
export const turnUrl = process.env.TURN_URL || 'stun:stun.l.google.com:19302';
