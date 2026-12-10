# eclass ext

A tiny Chrome + Firefox extension for **Open eClass 4.x** sites (e.g. `eclass.uniwa.gr`, which runs 4.4.2).
It remembers your login and signs you in automatically. Built with [WXT](https://wxt.dev), Preact and TypeScript.
The UI uses only the [Radix Gray](https://www.radix-ui.com/colors) scale and has a light/dark toggle.

## What it does

- **Any Open eClass 4.x site.** You enter your site URL once, e.g. `https://eclass.uniwa.gr`.
- **Auto-login.** On the login page it fills `uname` and `pass` and submits. If you open the landing page while logged out, it sends you to the login page first.
- **Does nothing when you're already logged in.** It detects the logout form or link.
- **Loop protection.** If eClass rejects the login, or shows the form again right after a try, the extension stops and the popup shows the *Sign-in failed* screen.
- **Logout aware.** After you click *Logout* it stays out of the way for 2 minutes.
- **Local only.** Your password is encrypted with AES-GCM (Web Crypto) and kept in `browser.storage.local`.
- **Minimal permissions.** It asks for `storage` and `scripting`, plus host access to *your* eClass site only, requested when you save.

> **Security note:** the encryption key is stored next to the data in extension storage. That stops casual snooping and plain-text leaks. It does not protect against someone who has full access to your browser profile.

## Develop

```bash
npm install
npm run dev            # Chrome with hot reload
npm run dev:firefox    # Firefox with hot reload
npm test               # Vitest unit tests
npm run typecheck
```

## Build & load

```bash
npm run build          # -> .output/chrome-mv3
npm run build:firefox  # -> .output/firefox-mv3
npm run zip && npm run zip:firefox   # store-ready zips
```

- **Chrome / Edge / Brave:** open `chrome://extensions`, turn on *Developer mode*, click *Load unpacked* and pick `.output/chrome-mv3`.
- **Firefox (128+):** open `about:debugging#/runtime/this-firefox`, click *Load Temporary Add-on…* and pick `.output/firefox-mv3/manifest.json`.

Then open the popup, enter your site, username and password, and allow access to the site when prompted.

## Layout

```
src/
  entrypoints/   background.ts (registers the content script), autologin.content.ts, popup/
  lib/           url, eclass (DOM detection), decide, loginGuard, autologin, crypto, vault, storage, registration, actions
  components/    Header, Button, TextField, PasswordField, Switch, Badge, AccountCard, Alert, CredentialsForm, icons
  screens/       Setup, Active, Paused, AuthError, Edit
  hooks/         useSettings, useTheme
  styles/        radix-gray, base, controls, cards
tests/           url, eclass, loginGuard/decide, crypto
```

Every source file stays well under 100 lines.
