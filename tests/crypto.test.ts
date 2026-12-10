import { describe, expect, it } from 'vitest';
import { decrypt, encrypt, exportKey, fromBase64, generateKey, importKey, toBase64 } from '@/lib/crypto';

describe('crypto', () => {
  it('round-trips through AES-GCM and a JWK export', async () => {
    const key = await generateKey();
    const secret = await encrypt('pässwörd-🔐', key);
    expect(secret.data).not.toContain('pässwörd');
    const restored = await importKey(await exportKey(key));
    expect(await decrypt(secret, restored)).toBe('pässwörd-🔐');
  });

  it('uses a fresh IV each time', async () => {
    const key = await generateKey();
    const [a, b] = await Promise.all([encrypt('x', key), encrypt('x', key)]);
    expect(a.iv).not.toBe(b.iv);
  });

  it('rejects the wrong key', async () => {
    const secret = await encrypt('x', await generateKey());
    await expect(decrypt(secret, await generateKey())).rejects.toThrow();
  });

  it('base64 helpers are inverse', () => {
    const bytes = new Uint8Array([0, 1, 254, 255]);
    expect(fromBase64(toBase64(bytes))).toEqual(bytes);
  });
});
