import axios from "axios";

const API = "http://localhost:8080/api/analysis";
const getToken = () => localStorage.getItem("token");

export const getCombinedAnalysis = async (fileId) => {
  const response = await axios.get(`${API}/${fileId}`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
  return response.data;
};
