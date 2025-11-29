import axios from "axios";
import type { InternalAxiosRequestConfig } from "axios";

const BASE_URL = "http://localhost:5000/api";

export const publicApi = axios.create({
  baseURL: `${BASE_URL}/forms`,
});

export const adminApi = axios.create({
  baseURL: `${BASE_URL}/admin`,
});

// Attach admin token before every request
adminApi.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("adminToken");

    if (token) {
      // use .set() instead of replacing the whole headers object
      config.headers.set("x-admin-token", token);
    }

    return config;
  },
  (error) => Promise.reject(error)
);
