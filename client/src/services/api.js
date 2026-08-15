import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5001/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authApi = {
  register: (data) => api.post("/auth/register", data).then((r) => r.data),
  login: (data) => api.post("/auth/login", data).then((r) => r.data),
};

export const resumeApi = {
  upload: (file) => {
    const form = new FormData();
    form.append("resume", file);
    return api
      .post("/resumes/upload", form, { headers: { "Content-Type": "multipart/form-data" } })
      .then((r) => r.data);
  },
  list: () => api.get("/resumes").then((r) => r.data),
  get: (id) => api.get(`/resumes/${id}`).then((r) => r.data),
  analyze: (id, jobDescription) =>
    api.post(`/resumes/${id}/analyze`, { jobDescription }).then((r) => r.data),
  recommendations: (id) => api.get(`/resumes/${id}/recommendations`).then((r) => r.data),
};

export const jobApi = {
  list: () => api.get("/jobs").then((r) => r.data),
  create: (data) => api.post("/jobs", data).then((r) => r.data),
};

export default api;
