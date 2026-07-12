import axios from "axios";

const API = "http://localhost:8080/api/unit-tests";

const getToken = () => {
  return localStorage.getItem("token");
};

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`,
  },
});

export const generateUnitTests = async (fileId) => {

  const response = await axios.post(
    `${API}/generate/${fileId}`,
    {},
    authHeader()
  );

  return response.data;

};