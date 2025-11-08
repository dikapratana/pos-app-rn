import { clearToken, getToken, setToken } from "@/utils/storage/token";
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
    if (token) await setToken(token);
    else await clearToken();

    set({ token });
  },
  loadToken: async () => {
    const token = await getToken();
    set({ token, isHydrated: true });
  },
}));
