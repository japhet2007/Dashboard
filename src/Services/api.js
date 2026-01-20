import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'
const api = axios.create({
  baseURL: baseURL, // Laravel API
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

// Intercepteur (optionnel)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Erreur API:', error.response)
    return Promise.reject(error)
  },
)

export default api
