import api from './api'

export const getNiveaux = () => {
  return api.get('/niveaux')
}
