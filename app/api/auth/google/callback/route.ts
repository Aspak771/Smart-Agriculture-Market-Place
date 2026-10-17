import { NextRequest } from 'next/server';
import { completeGoogleOAuth } from '@/lib/auth/google';

export async function GET(request: NextRequest) {
  return completeGoogleOAuth(request);
}
