import { S3Client } from '@aws-sdk/client-s3';

export const BUCKET = process.env.SHELBY_S3_BUCKET || '';

export const s3 = new S3Client({
  region: 'default',
  endpoint: 'https://s3.beta.shelby.xyz',
  forcePathStyle: true,
  requestChecksumCalculation: 'WHEN_REQUIRED',
  credentials: {
    accessKeyId: process.env.SHELBY_S3_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.SHELBY_S3_SECRET_ACCESS_KEY || '',
  },
});
