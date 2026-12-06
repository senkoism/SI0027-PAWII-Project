// Mini Project - Pertemuan 23-24-25: Instance Axios + interceptor token JWT
// TODO 1: lengkapi interceptor di bawah ini.

import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

api.interceptors.request.use((config) => {
  // Baca token dari localStorage
  const token = localStorage.getItem("token");

  // Jika token ada, set header Authorization
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
