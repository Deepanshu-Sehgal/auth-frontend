import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5001/api/auth",
});

// Attach token automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const signupAPI = async (data: any) => {
  const res = await API.post("/signup", data);
  return res.data;
};

export const loginAPI = async (data: any) => {
  const res = await API.post("/login", data);
  return res.data;
};