import axios from "axios";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";

import { API_URL } from '../env';

const api = axios.create({
  baseURL: API_URL || "",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const { response } = error;

    if (response) {
      if (response.status === 401) {
        await SecureStore.deleteItemAsync("access_token");
        console.warn("Unauthorized — redirecting to login");
        router.replace("/login");
      }

      return Promise.reject(response.data);
    }

    return Promise.reject({
      status: 500,
      message: error.message || "Internal Server Error",
      data: null,
    });
  }
);

export default api;
