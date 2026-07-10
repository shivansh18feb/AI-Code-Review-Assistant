import axios from "axios";

const API = "http://localhost:8080/api/projects";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// Get All Projects
export const getProjects = async () => {
  return axios.get(API, getAuthHeader());
};

// Get Project By ID
export const getProjectById = async (id) => {
  return axios.get(`${API}/${id}`, getAuthHeader());
};

// Create Project
export const createProject = async (project) => {
  return axios.post(API, project, getAuthHeader());
};

// Update Project
export const updateProject = async (id, project) => {
  return axios.put(`${API}/${id}`, project, getAuthHeader());
};

// Delete Project
export const deleteProject = async (id) => {
  return axios.delete(`${API}/${id}`, getAuthHeader());
};