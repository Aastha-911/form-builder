import axios from "axios";
import type { InternalAxiosRequestConfig } from "axios";

const BASE_URL = "http://localhost:5000/api";

export const publicApi = axios.create({
  baseURL: `${BASE_URL}/admin/forms`,
});

export const adminApi = axios.create({
  baseURL: `${BASE_URL}/admin`,
});

adminApi.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("adminToken");

    if (token) {
      config.headers.set("x-admin-token", token);
    }

    return config;
  },
  (error) => Promise.reject(error)
);
