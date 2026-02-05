<template>
  <section class="py-5 bg-body-tertiary">
    <div class="container">

      <div v-if="loading" class="text-center text-muted">
        Loading article...
      </div>

      <div v-else class="mx-auto" style="max-width: 800px;">
        <h1 class="mb-3">{{ article.title }}</h1>

        <p class="text-muted mb-4">
          {{ new Date(article.createdAt).toLocaleDateString() }}
        </p>

        <p class="fs-5">
          {{ article.body }}
        </p>

        <router-link
          to="/articles"
          class="btn btn-outline-secondary mt-4"
        >
          ← Back to articles
        </router-link>
      </div>

    </div>
  </section>
</template>

<script>
import api from '@/api/axios'

export default {
  name: 'ArticleDetail',

  data() {
    return {
      article: null,
      loading: true,
    }
  },

  async mounted() {
    try {
      const slug = this.$route.params.slug
      const res = await api.get(`/articles/${slug}`)
      this.article = res.data.article
    } catch (e) {
      alert('Article not found')
    } finally {
      this.loading = false
    }
  },
}
</script>
