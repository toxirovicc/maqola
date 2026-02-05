<template>
  <main class="form-signin w-100 m-auto text-center">
    <form
      class="p-4 p-md-5 border rounded-3 bg-body"
      @submit.prevent="register"
    >
      <h1 class="h3 mb-3 fw-normal">Create account</h1>

      <div class="form-floating mb-2">
        <input
          v-model="username"
          type="text"
          class="form-control"
          placeholder="Username"
          required
        />
        <label>Username</label>
      </div>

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

      <button class="w-100 btn btn-lg btn-success" type="submit">
        Sign up
      </button>

      <p class="mt-3 mb-0 text-muted">
        Already have an account?
        <router-link to="/login">Sign in</router-link>
      </p>
    </form>
  </main>
</template>
<script>
import { useUserStore } from '@/store/user'

export default {
  name: 'Register',

  data() {
    return {
      username: '',
      email: '',
      password: '',
      loading: false,
    }
  },

  methods: {
    async register() {
      try {
        this.loading = true
        const userStore = useUserStore()

        await userStore.register({
          username: this.username,
          email: this.email,
          password: this.password,
        })

        this.$router.push('/')
      } catch (e) {
        alert('Registration failed')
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
