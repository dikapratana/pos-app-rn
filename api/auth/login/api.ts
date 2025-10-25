import api from "../../api";

export const postLogin = async (payload: LoginRequest) => {
  
  const res = await api.post('/api/login', payload)

  return res.data;
}