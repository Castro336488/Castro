import { NextRequest, NextResponse } from 'next/server';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { s3, BUCKET } from '../../lib/shelby-s3';

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const name = (searchParams.get('name') || 'file')
      .replace(/[\/\\]/g, '-')
      .replace(/\s+/g, '-');
    const owner = searchParams.get('owner') || '';
    if (!/^0x[0-9a-fA-F]{1,64}$/.test(owner)) {
      return NextResponse.json({ error: 'Invalid owner' }, { status: 400 });
    }
    const key = `${owner}/${Date.now()}-${name}`;
    const data = new Uint8Array(await req.arrayBuffer());
    await s3.send(
      new PutObjectCommand({
        Bucket: BUCKET,
        Key: key,
        Body: data,
        ContentType: req.headers.get('content-type') || 'application/octet-stream',
      })
    );
    return NextResponse.json({ success: true, blobName: key });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
