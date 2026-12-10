import { browser } from 'wxt/browser';
import { decrypt, encrypt, exportKey, generateKey, importKey } from './crypto';
import type { Secret } from './types';

const KEY_NAME = 'cryptoKey';

/** Loads the per-install AES key, creating it on first use. */
async function loadKey(): Promise<CryptoKey> {
  const stored = await browser.storage.local.get(KEY_NAME);
  const jwk = stored[KEY_NAME] as JsonWebKey | undefined;
  if (jwk) return importKey(jwk);
  const key = await generateKey();
  await browser.storage.local.set({ [KEY_NAME]: await exportKey(key) });
  return key;
}

export async function sealPassword(password: string): Promise<Secret> {
  return encrypt(password, await loadKey());
}

export async function openPassword(secret: Secret): Promise<string> {
  return decrypt(secret, await loadKey());
}
