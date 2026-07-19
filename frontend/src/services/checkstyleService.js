import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

const getToken = () => localStorage.getItem("token");

export const analyzeCheckstyle = async (fileId) => {
  const response = await axios.get(
    `${API}/checkstyle/${fileId}`,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  );

  return response.data;
};