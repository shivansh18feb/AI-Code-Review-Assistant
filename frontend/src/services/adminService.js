import api from "../api/axiosConfig";

const getToken = () => localStorage.getItem("token");
const authHeader = () => ({ Authorization: `Bearer ${getToken()}` });

export const getAdminUsers = async () => {
  const response = await api.get("/admin/users", { headers: authHeader() });
  return response.data;
};

export const deleteAdminUser = async (id) => {
  const response = await api.delete(`/admin/users/${id}`, { headers: authHeader() });
  return response.data;
};

export const getAdminProjects = async () => {
  const response = await api.get("/admin/projects", { headers: authHeader() });
  return response.data;
};

export const deleteAdminProject = async (id) => {
  const response = await api.delete(`/admin/projects/${id}`, { headers: authHeader() });
  return response.data;
};
