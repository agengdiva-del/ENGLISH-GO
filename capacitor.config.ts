import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.englishgo.app',
  appName: 'EnglishGo',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    cleartext: false,
  },
  android: {
    backgroundColor: '#1D72F3',
    allowMixedContent: false,
  },
};

export default config;
