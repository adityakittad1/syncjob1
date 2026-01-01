import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const apiClient = axios.create({
  baseURL: API,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const skillsApi = {
  getAll: () => apiClient.get('/skills'),
};

export const tasksApi = {
  getAll: (skillId) => apiClient.get('/tasks', { params: skillId ? { skill_id: skillId } : {} }),
  submit: (data) => apiClient.post('/students/tasks/submit', data),
};

export const studentApi = {
  getProfile: () => apiClient.get('/students/profile'),
  getApplications: () => apiClient.get('/students/applications'),
};

export const companyApi = {
  createRole: (data) => apiClient.post('/companies/roles', data),
  getRoles: () => apiClient.get('/companies/roles'),
  getCandidates: (roleId) => apiClient.get(`/companies/candidates/${roleId}`),
};

export const collegeApi = {
  getStats: () => apiClient.get('/colleges/stats'),
  getDepartmentStats: () => apiClient.get('/colleges/department-stats'),
};