import type { UserProfile } from '@/lib/types/marketplace';
import { NextRequest, NextResponse } from 'next/server';

export const SESSION_COOKIE = 'sam_session';
export const OAUTH_STATE_COOKIE = 'sam_oauth_state';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;
export const OAUTH_STATE_MAX_AGE = 10 * 60;

export type SessionUser = Omit<UserProfile, 'passwordHash'>;

export interface SessionPayload {
  user: SessionUser;
  expiresAt: string;
}

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error('SESSION_SECRET must be at least 32 characters');
  }
  return secret;
}

async function getEncryptionKey() {
  const digest = await crypto.subtle.digest('SHA-256', encoder.encode(getSessionSecret()));
  return crypto.subtle.importKey('raw', digest, 'AES-GCM', false, ['encrypt', 'decrypt']);
}

function encodeBase64Url(bytes: Uint8Array): string {
  return Buffer.from(bytes).toString('base64url');
}

function decodeBase64Url(value: string): Uint8Array {
  return new Uint8Array(Buffer.from(value, 'base64url'));
}

export function getCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge,
  };
}

export async function encryptSession<T extends object>(payload: T): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    await getEncryptionKey(),
    encoder.encode(JSON.stringify(payload)),
  );

  return `${encodeBase64Url(iv)}.${encodeBase64Url(new Uint8Array(ciphertext))}`;
}

export async function decryptSession<T extends object>(value?: string): Promise<T | null> {
  if (!value) return null;

  const parts = value.split('.');
  if (parts.length !== 2) return null;

  try {
    const iv = decodeBase64Url(parts[0]);
    const ciphertext = decodeBase64Url(parts[1]);
    const plaintext = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: iv.buffer as ArrayBuffer },
      await getEncryptionKey(),
      ciphertext as BufferSource,
    );
    return JSON.parse(decoder.decode(plaintext)) as T;
  } catch {
    return null;
  }
}

export async function createSessionResponse(request: NextRequest, user: UserProfile) {
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE * 1000).toISOString();
  const response = NextResponse.redirect(
    new URL('/login-success?oauth=true', request.nextUrl.origin),
    303,
  );
  response.cookies.set(
    SESSION_COOKIE,
    await encryptSession<SessionPayload>({ user, expiresAt }),
    getCookieOptions(SESSION_MAX_AGE),
  );
  return response;
}
