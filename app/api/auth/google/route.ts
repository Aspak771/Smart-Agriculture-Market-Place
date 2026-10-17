import { NextRequest } from 'next/server';
import { startGoogleOAuth } from '@/lib/auth/google';

export async function GET(request: NextRequest) {
  return startGoogleOAuth(request);
}
