import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// Upload Code
export const uploadCode = async (projectId, codeFile) => {
  return axios.post(
    `${API}/projects/${projectId}/files`,
    codeFile,
    getAuthHeader()
  );
};

// Get Files By Project
export const getFiles = async (projectId) => {
  return axios.get(
    `${API}/projects/${projectId}/files`,
    getAuthHeader()
  );
};

// Delete File
export const deleteFile = async (fileId) => {
  return axios.delete(
    `${API}/files/${fileId}`,
    getAuthHeader()
  );
};