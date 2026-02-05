<template>
  <main class="form-signin w-100 m-auto text-center">
    <form
      class="p-4 p-md-5 border rounded-3 bg-body"
      @submit.prevent="login"
    >
      <h1 class="h3 mb-3 fw-normal">Sign in</h1>

      <div class="form-floating mb-2">
        <input
          v-model="email"
          type="email"
          class="form-control"
          placeholder="Email"
          required
        />
        <label>Email address</label>
      </div>

      <div class="form-floating mb-3">
        <input
          v-model="password"
          type="password"
          class="form-control"
          placeholder="Password"
          required
        />
        <label>Password</label>
      </div>

      <button class="w-100 btn btn-lg btn-primary" type="submit">
        Sign in
      </button>

      <p class="mt-3 mb-0 text-muted">© 2026</p>
    </form>
  </main>
</template>

<script>
import { useUserStore } from '@/store/user'

export default {
  name: 'Login',

  data() {
    return {
      email: '',
      password: '',
      loading: false,
    }
  },

  methods: {
    async login() {
      try {
        this.loading = true
        const userStore = useUserStore()

        await userStore.login({
          email: this.email,
          password: this.password,
        })

        this.$router.push('/')
      } catch (e) {
        alert('Wrong email or password')
      } finally {
        this.loading = false
      }
    },
  },
}
</script>

<style scoped>
.form-signin {
  max-width: 380px;
  padding-top: 100px;
}
</style>
