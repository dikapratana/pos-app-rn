import * as SecureStore from "expo-secure-store";
export const ACCESS_TOKEN = 'access_token';

export const setToken = async (token: string) => {
  await SecureStore.setItemAsync(ACCESS_TOKEN, token);
};

export const getToken = async () => {
  return await SecureStore.getItemAsync(ACCESS_TOKEN);
};

export const clearToken = async () => {
  await SecureStore.deleteItemAsync(ACCESS_TOKEN);
};
