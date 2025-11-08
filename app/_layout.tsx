import { QueryProvider } from "@/context/QueryProvider";
import "@/global.css";
import { useAuthStore } from "@/store/useAuthStore";
import { Slot, useRouter } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const router = useRouter();
  const { token, isHydrated, loadToken } = useAuthStore();
  const [isAppReady, setIsAppReady] = useState(false);

  // 1️⃣ Jalankan inisialisasi token
  useEffect(() => {
    const init = async () => {
      await loadToken();
      setIsAppReady(true);
      await SplashScreen.hideAsync();
    };
    init();
  }, []);

  // 2️⃣ Navigasi hanya setelah semuanya siap (hydrated + appReady)
  useEffect(() => {
    if (!isAppReady || !isHydrated) return;

    // Gunakan requestAnimationFrame agar router sudah siap sepenuhnya
    requestAnimationFrame(() => {
      if (token) router.replace("/(app)?/");
      else router.replace("/(auth)/login");
    });
  }, [isAppReady, isHydrated, token]);

  // 3️⃣ Tampilkan loader sampai siap
  if (!isAppReady || !isHydrated) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // 4️⃣ Render utama
  return (
    <QueryProvider>
      <Slot />
    </QueryProvider>
  );
}
