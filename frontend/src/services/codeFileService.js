import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

const getToken = () => {
  return localStorage.getItem("token");
};

export const uploadCode = async (projectId, codeFile) => {
  return axios.post(
    `${API}/projects/${projectId}/files`,
    codeFile,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    }
  );
};

export const getFilesByProject = async (projectId) => {
  return axios.get(
    `${API}/projects/${projectId}/files`,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    }
  );
};

export const deleteCodeFile = async (fileId) => {
  return axios.delete(
    `${API}/files/${fileId}`,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    }
  );
};

export const uploadZip = async (projectId, file) => {
  const formData = new FormData();
  formData.append("file", file);
  return axios.post(
    `${API}/projects/${projectId}/upload-zip`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );
};