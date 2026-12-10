import { defineConfig } from 'wxt';
import preact from '@preact/preset-vite';

export default defineConfig({
  srcDir: 'src',
  manifestVersion: 3,
  vite: () => ({ plugins: [preact()] }),
  manifest: ({ browser }) => ({
    name: 'eclass ext',
    description: 'Securely remembers your Open eClass 4.x login and signs you in automatically.',
    permissions: ['storage', 'scripting'],
    optional_host_permissions: ['https://*/*', 'http://*/*'],
    ...(browser === 'firefox' && {
      browser_specific_settings: {
        gecko: {
          id: 'eclass-ext@geobasinas',
          strict_min_version: '128.0',
          // Credentials never leave the browser except to the user's own eClass site.
          data_collection_permissions: { required: ['none'] },
        },
      },
    }),
  }),
});
