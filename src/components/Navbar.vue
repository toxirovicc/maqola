<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
      <router-link class="navbar-brand" to="/">ArticleApp</router-link>

      <div class="collapse navbar-collapse show">
        <!-- LEFT MENU -->
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link class="nav-link" to="/">Home</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/articles">Articles</router-link>
          </li>
        </ul>

        <!-- RIGHT MENU -->
        <div class="d-flex align-items-center">
          <!-- LOGGED -->
          <template v-if="user">
            <span class="text-white me-3">
              👤 {{ user.username }}
            </span>
            <button
              class="btn btn-sm btn-outline-light"
              @click="logout"
            >
              Logout
            </button>
          </template>

          <!-- NOT LOGGED -->
          <template v-else>
            <router-link
              to="/login"
              class="btn btn-sm btn-outline-light me-2"
            >
              Login
            </router-link>
            <router-link
              to="/register"
              class="btn btn-sm btn-outline-light"
            >
              Register
            </router-link>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/user'

const router = useRouter()
const userStore = useUserStore()

const user = computed(() => userStore.user)

const logout = () => {
  userStore.logout()
  router.push('/login')
}
</script>
