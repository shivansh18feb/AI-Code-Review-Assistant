import api from "../api/axiosConfig";

const getToken = () => localStorage.getItem("token");
const authHeader = () => ({ Authorization: `Bearer ${getToken()}` });

export const getUserById = async (id) => {
  const response = await api.get(`/users/${id}`, { headers: authHeader() });
  return response.data;
};

export const updateUser = async (id, data) => {
  const response = await api.put(`/users/${id}`, data, { headers: authHeader() });
  return response.data;
};

export const getAllUsers = async () => {
  const response = await api.get("/users", { headers: authHeader() });
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await api.delete(`/users/${id}`, { headers: authHeader() });
  return response.data;
};

export const resetPassword = async (data) => {
  const response = await api.post("/users/reset-password", data, {
    headers: authHeader(),
  });
  return response.data;
};
