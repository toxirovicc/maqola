import { defineStore } from 'pinia'
import api from '@/api/axios'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
  }),

  actions: {
    async register(payload) {
      const res = await api.post('/users', {
        user: payload,
      })

      this.user = res.data.user
      this.token = res.data.user.token

      localStorage.setItem('user', JSON.stringify(this.user))
      localStorage.setItem('token', this.token)
    },

    async login(payload) {
      const res = await api.post('/users/login', {
        user: payload,
      })

      this.user = res.data.user
      this.token = res.data.user.token

      localStorage.setItem('user', JSON.stringify(this.user))
      localStorage.setItem('token', this.token)
    },

    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('user')
      localStorage.removeItem('token')
    },
  },
})

