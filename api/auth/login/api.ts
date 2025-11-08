import { api } from "@/api/endpoints";
import fetchApi from "../../fetch-api";

export const postLogin = async (payload: LoginRequest) => {
  const res = await fetchApi.post(api.login, payload);
  return res.data; 
};