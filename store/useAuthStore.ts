import * as SecureStore from "expo-secure-store";
import { create } from "zustand";

interface AuthState {
  token: string | null;
  isHydrated: boolean;
  setToken: (token: string | null) => Promise<void>;
  loadToken: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  isHydrated: false,

  setToken: async (token) => {
    if (token) await SecureStore.setItemAsync("token", token);
    else await SecureStore.deleteItemAsync("token");

    set({ token });
  },

  loadToken: async () => {
    const token = await SecureStore.getItemAsync("token");
    set({ token, isHydrated: true });
  },
}));
