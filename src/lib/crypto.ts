import type { Secret } from './types';

const ALGO = { name: 'AES-GCM', length: 256 } as const;

export const toBase64 = (bytes: Uint8Array): string =>
  btoa(String.fromCharCode(...bytes));

export const fromBase64 = (text: string): Uint8Array<ArrayBuffer> =>
  Uint8Array.from(atob(text), (c) => c.charCodeAt(0));

export function generateKey(): Promise<CryptoKey> {
  return crypto.subtle.generateKey(ALGO, true, ['encrypt', 'decrypt']);
}

export function exportKey(key: CryptoKey): Promise<JsonWebKey> {
  return crypto.subtle.exportKey('jwk', key);
}

export function importKey(jwk: JsonWebKey): Promise<CryptoKey> {
  return crypto.subtle.importKey('jwk', jwk, ALGO, false, ['encrypt', 'decrypt']);
}

export async function encrypt(plain: string, key: CryptoKey): Promise<Secret> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = new TextEncoder().encode(plain);
  const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, data);
  return { iv: toBase64(iv), data: toBase64(new Uint8Array(cipher)) };
}

export async function decrypt(secret: Secret, key: CryptoKey): Promise<string> {
  const iv = fromBase64(secret.iv);
  const plain = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv },
    key,
    fromBase64(secret.data),
  );
  return new TextDecoder().decode(plain);
}
