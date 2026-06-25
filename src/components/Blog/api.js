import axios from 'axios';

const API_URL = 'https://to-dos-api.softclub.tj'; 

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const todoService = {
  // 1. Гирифтани ҳамаи вазифаҳо (GET)
  getAll: async () => {
    try {
      const response = await api.get('/api/ToDo');
      return response.data;
    } catch {
      try {
        const response = await api.get('/api/ToDos');
        return response.data;
      } catch {
        const response = await api.get('/api/todos');
        return response.data;
      }
    }
  },

  // 2. Сохтани вазифаи нав (POST)
  create: async (title) => {
    const data = { title, isCompleted: false };
    try {
      const response = await api.post('/api/ToDo', data);
      return response.data;
    } catch {
      try {
        const response = await api.post('/api/ToDos', { title, isCompleted: false });
        return response.data;
      } catch {
        const response = await api.post('/api/todos', { title, completed: false });
        return response.data;
      }
    }
  },

  // 3. Таҳрир/Навсозӣ (PUT)
  update: async (id, updatedData) => {
    const data = {
      id: id,
      title: updatedData.title,
      isCompleted: updatedData.isCompleted
    };
    try {
      const response = await api.put('/api/ToDo', data);
      return response.data;
    } catch {
      try {
        const response = await api.put('/api/ToDos', data);
        return response.data;
      } catch {
        const response = await api.put(`/api/todos/${id}`, { title: updatedData.title, completed: updatedData.isCompleted });
        return response.data;
      }
    }
  },

  // 4. Нест кардан (DELETE)
  delete: async (id) => {
    try {
      const response = await api.delete(`/api/ToDo?id=${id}`);
      return response.data;
    } catch {
      try {
        const response = await api.delete(`/api/ToDos?id=${id}`);
        return response.data;
      } catch {
        const response = await api.delete(`/api/todos/${id}`);
        return response.data;
      }
    }
  }
};