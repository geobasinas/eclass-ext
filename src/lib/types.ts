export type Theme = 'light' | 'dark';

/** AES-GCM ciphertext, both parts base64-encoded. */
export interface Secret {
  iv: string;
  data: string;
}

/** Everything the extension keeps in browser.storage.local. */
export interface Settings {
  site: string;
  username: string;
  secret: Secret | null;
  enabled: boolean;
  theme: Theme | null;
  authError: string | null;
  /** One-shot "sign in now / retry" window, epoch ms. */
  forceUntil: number;
}

export const DEFAULTS: Settings = {
  site: '',
  username: '',
  secret: null,
  enabled: true,
  theme: null,
  authError: null,
  forceUntil: 0,
};

export type View = 'setup' | 'active' | 'paused' | 'error' | 'edit';

export interface CredentialsInput {
  site: string;
  username: string;
  password: string;
}
