import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
});

// 🔐 Interceptor JWT
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (
    token &&
    !config.url?.includes("auth/login") &&
    !config.url?.includes("auth/register")
  ) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

    // gestion des erreurs 401 (token expiré ou invalide)
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default API;