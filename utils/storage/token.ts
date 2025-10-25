import * as SecureStore from "expo-secure-store";

export const setToken = async (token: string) => {
  await SecureStore.setItemAsync("access_token", token);
};

export const getToken = async () => {
  return await SecureStore.getItemAsync("access_token");
};

export const clearToken = async () => {
  await SecureStore.deleteItemAsync("access_token");
};
