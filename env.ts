import Constants from 'expo-constants';

type Env = {
  API_URL: string;
  API_KEY: string;
};

// Ambil extra dari expoConfig
const extra = Constants.expoConfig?.extra as Env | undefined;

if (!extra) {
  throw new Error(
    'ExpoConfig extra not found. Pastikan app.config.js sudah terkonfigurasi dengan benar.'
  );
}

export const { API_URL, API_KEY } = extra;
