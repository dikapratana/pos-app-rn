import { QueryProvider } from "@/context/QueryProvider";
import "@/global.css";
import { useAuthStore } from "@/store/useAuthStore";
import { Slot, useRouter } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const router = useRouter();
  const { token, isHydrated, loadToken } = useAuthStore();

  const init = async () => {
    await loadToken();
    await SplashScreen.hideAsync();
  };

  useEffect(() => {
    init();
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    if (token) router.replace("/(app)?/");
    else router.replace("/(auth)/login");
  }, [isHydrated, token]);

  if (!isHydrated) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <QueryProvider>
      <Slot />
    </QueryProvider>
  );
}
