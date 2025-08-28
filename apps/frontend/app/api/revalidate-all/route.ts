/* eslint-disable no-console */
import { revalidatePath } from 'next/cache';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const secret = req.headers.get('x-revalidate-secret');
    if (secret !== process.env.SANITY_REVALIDATE_SECRET) {
      return NextResponse.json(
        {
          message: '🔒 Access denied: Invalid security key',
          status: 'error',
        },
        { status: 401 }
      );
    }

    // Revalidate the root page
    revalidatePath('/', 'layout');

    return NextResponse.json({
      message: '✅ Entire app revalidated',
      status: 'success',
      revalidated: true,
      timestamp: new Date().toLocaleString(),
    });
  } catch (err: unknown) {
    console.error(err);
    return NextResponse.json(
      {
        message: '❌ Something went wrong while refreshing the content',
        status: 'error',
        details: err instanceof Error ? err.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
