import { NextRequest, NextResponse } from 'next/server';
import { GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { s3, BUCKET } from '../../lib/shelby-s3';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const blobName = new URL(req.url).searchParams.get('blobName') || '';
    if (!/^0x[0-9a-fA-F]{1,64}\/.+/.test(blobName)) {
      return NextResponse.json({ error: 'Invalid blobName' }, { status: 400 });
    }
    const url = await getSignedUrl(
      s3,
      new GetObjectCommand({ Bucket: BUCKET, Key: blobName }),
      { expiresIn: 3600 }
    );
    return NextResponse.json({ url });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
