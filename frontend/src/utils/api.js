import axios from "axios";

import { getAuthToken } from "../contexts/AuthContext.jsx";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const token = getAuthToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const extractApiErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || "Something went wrong.";
