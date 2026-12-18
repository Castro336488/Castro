import { NextRequest, NextResponse } from 'next/server';
import { ListObjectsV2Command } from '@aws-sdk/client-s3';
import { s3, BUCKET } from '../../lib/shelby-s3';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const owner = new URL(req.url).searchParams.get('owner') || '';
    if (!/^0x[0-9a-fA-F]{1,64}$/.test(owner)) {
      return NextResponse.json({ blobs: [] });
    }
    const out = await s3.send(
      new ListObjectsV2Command({ Bucket: BUCKET, Prefix: owner + '/' })
    );
    const blobs = (out.Contents || []).map((o) => {
      const blobName = o.Key as string;
      const name = blobName.slice(owner.length + 1).replace(/^\d+-/, '');
      return { name, blobName, owner, uploadedAt: o.LastModified?.toISOString() };
    });
    return NextResponse.json({ blobs });
  } catch (e: any) {
    return NextResponse.json({ error: e.message, blobs: [] }, { status: 500 });
  }
}
