<template>
  <div class="container py-5 text-center">
    <h1 class="display-5 fw-bold">
      Welcome{{ user ? ', ' + user.username : '' }} 👋
    </h1>

    <p class="fs-5 text-muted mt-3">
      This is a demo platform where you can read and publish articles.
    </p>

    <router-link
      to="/articles"
      class="btn btn-primary btn-lg mt-4"
    >
      Go to Articles
    </router-link>
  </div>
</template>

<script>
export default {
  name: 'Home',
  computed: {
    user() {
      return JSON.parse(localStorage.getItem('user'))
    }
  }
}
</script>
