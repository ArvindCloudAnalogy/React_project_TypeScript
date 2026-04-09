import api from "./api";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export const registerUser = async (
  name: string,
  email: string,
  password: string
): Promise<AuthUser> => {
  const { data } = await api.post("/auth/register", { name, email, password });
  return data.user;
};

export const loginUser = async (
  email: string,
  password: string
): Promise<AuthUser> => {
  const { data } = await api.post("/auth/login", { email, password });
  return data.user;
};

export const logoutUser = async (): Promise<void> => {
  await api.post("/auth/logout");
};

export const getMe = async (): Promise<AuthUser> => {
  const { data } = await api.get("/auth/me");
  return data.user;
  
};