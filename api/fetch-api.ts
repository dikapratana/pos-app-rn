// fetch-api.ts (Simplified for 401 redirect handling, excluding login)

import axios from "axios";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";

import { API_URL } from '../env';
import { api } from './endpoints'; // Asumsi ini diimpor

// --- Konfigurasi ---
const UNAUTHORIZED_EXCEPTIONS = [
  API_URL + api.login, // <--- KUNCI: Kecualikan endpoint login
  // Anda bisa menambahkan endpoint 'register' atau 'forgot-password' di sini
];

// --- 1. SETUP AXIOS INSTANCE ---
const fetchApi = axios.create({
  baseURL: API_URL || "",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// --- 2. INTERCEPTOR: REQUEST (Tetap sama) ---
fetchApi.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// --- 3. INTERCEPTOR: RESPONSE (Modifikasi Utama) ---
fetchApi.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const { response, config } = error;

    if (response) {
      if (response.status === 401) {
        
        // Cek apakah URL yang gagal ada dalam daftar pengecualian
        const isLoginEndpoint = UNAUTHORIZED_EXCEPTIONS.some(
          // Gunakan optional chaining dan pastikan URL config tersedia
          (exceptionUrl) => config?.url?.endsWith(exceptionUrl.replace(API_URL, '')) 
        );
        
        if (!isLoginEndpoint) {
          // Hanya redirect jika BUKAN endpoint login
          await SecureStore.deleteItemAsync("access_token");
          console.warn("Unauthorized — redirecting to login");
          router.replace("/login");
        } 
        // Jika isLoginEndpoint TRUE, biarkan request gagal, dan 
        // error akan diteruskan ke useMutation/useForm untuk menampilkan pesan error login.
      }

      // Selalu kembalikan error respons data agar bisa di-handle oleh useQuery/useMutation
      return Promise.reject(response.data);
    }

    // Penanganan Error Jaringan/Lainnya (Non-Response)
    return Promise.reject({
      status: 500,
      message: error.message || "Internal Server Error",
      data: null,
    });
  }
);

export default fetchApi;