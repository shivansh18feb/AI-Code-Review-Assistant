import axios from "axios";

const API = "http://localhost:8080/api/reviews";

const getToken = () => {
  return localStorage.getItem("token");
};

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`,
  },
});

export const generateAiReview = async (fileId) => {
  return axios.post(
    `${API}/generate/${fileId}`,
    {},
    authHeader()
  );
};

export const getAllReviews = async () => {
  return axios.get(API, authHeader());
};

export const getReviewById = async (id) => {
  return axios.get(`${API}/${id}`, authHeader());
};

export const getReviewsByFile = async (fileId) => {
  return axios.get(`${API}/file/${fileId}`, authHeader());
};

export const deleteReview = async (id) => {
  return axios.delete(`${API}/${id}`, authHeader());
};