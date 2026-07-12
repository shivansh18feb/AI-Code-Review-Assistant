import axios from "axios";

const API = "http://localhost:8080/api/refactor";

const getToken = () => {
  return localStorage.getItem("token");
};

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`,
  },
});

export const refactorCode = async (fileId) => {
  const response = await axios.post(
    `${API}/${fileId}`,
    {},
    authHeader()
  );

  return response.data;
};