import api from "./api";
import TokenService from "./token.sevices.js";

const API_URL = import.meta.env.VITE_AUTH_API;

const register = async (userData) => {
  // ส่ง userData ตรง ๆ ใน body
  return await api.post(`${API_URL}/signup`, userData);
};

const login = async (email, password) => {
  const response = await api.post(`${API_URL}/signin`, { email, password });
  if (!response.data.token) {
    return response;
  }
  TokenService.setUser(response.data);
  return response;
};

const logout = () => {
  TokenService.removeUser();
};

const AuthService = {
  register,
  login,
  logout,
};

export default AuthService;
