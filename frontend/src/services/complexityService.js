import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

const getToken = () => localStorage.getItem("token");

export const getComplexityAnalysis = async (codeFileId) => {
  return axios.get(`${API}/complexity/${codeFileId}`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
};