import axios from "axios";

const API = "http://localhost:8080/api/quality-score";

const getToken = () => {
  return localStorage.getItem("token");
};

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`,
  },
});

export const generateQualityScore = async (fileId) => {

  const response = await axios.post(
    `${API}/${fileId}`,
    {},
    authHeader()
  );

  return response.data;

};