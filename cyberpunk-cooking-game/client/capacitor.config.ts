import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
    appId: 'com.cyberpunk.cooking',
    appName: '量子配送：觉醒纪元',
    webDir: 'dist',
    server: {
        androidScheme: 'https'
    }
};

export default config;
