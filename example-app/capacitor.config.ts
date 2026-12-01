import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.capgo.app.attest',
  appName: '@capgo/capacitor-app-attest',
  webDir: 'dist',
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
    },
    AppAttest: {
      cloudProjectNumber: '123456789012',
    },
  },
};

export default config;
