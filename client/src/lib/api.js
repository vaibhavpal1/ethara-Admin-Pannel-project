// API utility for backend endpoints
import axios from "axios";

const API_BASE = import.meta?.env?.VITE_API_BASE_URL || "http://localhost:8080";

const api = axios.create({
  baseURL: API_BASE,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const login = (data) => api.post(`/auth/login`, data);
export const signup = (data) => api.post(`/auth/signup`, data);

// Tasks
export const fetchTasks = (params) =>
  api.get(`/tasks`, { params });
export const fetchTask = (id) => api.get(`/tasks/${id}`);
export const createTask = (data) => api.post(`/tasks`, data);
export const updateTask = (id, data) =>
  api.patch(`/tasks/${id}`, data);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);
export const updateTaskStatus = (id, data) =>
  api.patch(`/tasks/${id}/status`, data);
export const updateTaskProgress = (id, data) =>
  api.patch(`/tasks/${id}/progress`, data);
export const fetchTaskStatusTrack = (id) => api.get(`/tasks/${id}/status-track`);

// User
export const fetchMe = () => api.get(`/users/me`);
export const changePassword = (data) => api.patch(`/users/me/password`, data);

// Users (Admin)
export const fetchUsers = () => api.get(`/users`);
export const changeUserRole = (id, data) =>
  api.patch(`/admin/users/${id}/role`, data);
export const changeUserStatus = (id, data) =>
  api.patch(`/admin/users/${id}/status`, data);

export default api;
