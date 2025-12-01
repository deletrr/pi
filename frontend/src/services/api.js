// src/services/api.js
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
export const updateUserProfile = async (data) => {
  // data deve ser um objeto, ex: { name: 'Novo Nome', email: 'novo@email.com' }
  // Nota: Você precisará criar a rota PUT /users/profile no seu backend Node.js para isso funcionar completamente.
  return api.put('/users/profile', data);
};

// ----------------------------------------------------------------------
// CONFIGURAÇÃO DO IP:
// Para Emulador Android (Android Studio): use 'http://10.0.2.2:3000'
// Para iOS Simulator: use 'http://localhost:3000'
// Para Dispositivo Físico (Expo Go): use o IP da sua máquina na rede local
// Exemplo: 'http://192.168.1.15:3000' (verifique com ipconfig ou ifconfig)
// ----------------------------------------------------------------------
const API_URL = 'http://192.168.15.147:3000'; // <--- ALTERE AQUI

const api = axios.create({
  baseURL: API_URL,
});

// Interceptor para adicionar o Token JWT em todas as requisições automaticamente
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error("Erro ao recuperar token:", error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// --- Funções Auxiliares da API ---

export const register = async (name, email, password) => {
  return api.post('/auth/register', { name, email, password });
};

export const login = async (email, password) => {
  return api.post('/auth/login', { email, password });
};

export const updateTeam = async (teamId) => {
  // O backend espera { team: '...' }
  return api.put('/users/team', { team: teamId });
};

export const getUserProfile = async () => {
  return api.get('/users/profile');
};

export const getModules = async () => {
  return api.get('/modules');
};

// Se precisar listar as aulas de um módulo específico (suportado pelo backend)
export const getLessonsByModule = async (moduleId) => {
  return api.get(`/modules/${moduleId}/lessons`);
};

export const getRanking = async () => {
  return api.get('/ranking');
};

export const addPoints = async (pointsToAdd) => {
  return api.post('/users/points', { pointsToAdd });
};

export const getExercisesByLesson = async (lessonId) => {
  return api.get(`/lessons/${lessonId}/exercises`);
};



export default api;