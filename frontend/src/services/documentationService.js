import axios from "axios";

const API = "http://localhost:8080/api/documentation";

const getToken = () => localStorage.getItem("token");

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`,
  },
});

export const generateDocumentation = async (fileId) => {

  const response = await axios.post(
    `${API}/generate/${fileId}`,
    {},
    authHeader()
  );

  return response.data;
};