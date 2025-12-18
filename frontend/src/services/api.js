/**
 * Cliente API - Tier 1: Presentación
 * Servicio para comunicación HTTP con el backend (Tier 2)
 */
import axios from 'axios';

// CONFIGURACION: Para conectar con el backend en otra maquina de la red,
// cambiar 'localhost' por la IP del servidor backend. Ejemplo: 'http://192.168.1.100:3001/api'
// O configurar la variable de entorno REACT_APP_API_URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://192.168.137.46:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Empresas API
export const empresasAPI = {
  getAll: () => api.get('/empresas'),
  getById: (id) => api.get(`/empresas/${id}`),
  create: (data) => api.post('/empresas', data),
  update: (id, data) => api.put(`/empresas/${id}`, data),
  delete: (id) => api.delete(`/empresas/${id}`),
};

// Servicios API
export const serviciosAPI = {
  getAll: () => api.get('/servicios'),
  getById: (id) => api.get(`/servicios/${id}`),
  create: (data) => api.post('/servicios', data),
  update: (id, data) => api.put(`/servicios/${id}`, data),
  delete: (id) => api.delete(`/servicios/${id}`),
};

// Contratos API
export const contratosAPI = {
  getAll: () => api.get('/contratos'),
  getById: (id) => api.get(`/contratos/${id}`),
  create: (data) => api.post('/contratos', data),
  update: (id, data) => api.put(`/contratos/${id}`, data),
  delete: (id) => api.delete(`/contratos/${id}`),
};

// Accidentes API - Gestion de accidentes de empleados
export const accidentesAPI = {
  getAll: () => api.get('/accidentes'),
  getById: (id) => api.get(`/accidentes/${id}`),
  create: (data) => api.post('/accidentes', data),
  update: (id, data) => api.put(`/accidentes/${id}`, data),
  delete: (id) => api.delete(`/accidentes/${id}`),
};

export default api;


