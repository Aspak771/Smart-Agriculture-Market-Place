import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { decryptSession, SESSION_COOKIE } from '@/lib/auth/session';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const session = await decryptSession<{ user?: unknown }>(
      cookieStore.get(SESSION_COOKIE)?.value,
    );
    const user = session?.user;
    return NextResponse.json({ user: user || null });
  } catch {
    return NextResponse.json({ user: null });
  }
}
