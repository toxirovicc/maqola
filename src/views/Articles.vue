<template>
  <section class="album py-5 bg-body-tertiary">
    <div class="container">
      <div class="pb-3">
        <h1 class="fw-light">Articles</h1>
        <p class="text-muted">
          Latest articles from our platform
        </p>
      </div>

      <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
        <div
          class="col"
          v-for="article in articles"
          :key="article.slug"
        >
          <div class="card shadow-sm h-100">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">
                {{ article.title }}
              </h5>

              <p class="card-text text-muted">
                {{ article.description }}
              </p>

              <div class="mt-auto d-flex justify-content-between align-items-center">
                <router-link
                  :to="`/articles/${article.slug}`"
                  class="btn btn-sm btn-outline-primary"
                >
                  Read
                </router-link>

                <small class="text-muted">
                  {{ new Date(article.createdAt).toLocaleDateString() }}
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script>
import api from '@/api/axios'

export default {
  name: 'Articles',

  data() {
    return {
      articles: []
    }
  },

  async mounted() {
    const res = await api.get('/articles')
    this.articles = res.data.articles
  }
}
</script>
