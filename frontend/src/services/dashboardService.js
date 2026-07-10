import axios from "axios";

const API = "http://localhost:8080/api/dashboard";

const getToken = () => {
  return localStorage.getItem("token");
};

export const getDashboardStats = async () => {
  return axios.get(`${API}/stats`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
};