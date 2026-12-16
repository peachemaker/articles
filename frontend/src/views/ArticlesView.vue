<script>
export default {
  computed: {
    articles() {
      return this.$store.state.articles;
    },
  },
  async mounted() {
    await this.$store.dispatch("fetchArticles");
  },
};
</script>

<template>
  <v-container>
    <h1 class="mb-4">Список статей</h1>

    <v-card v-for="article in articles" :key="article.id" class="mb-3">
      <v-card-title>{{ article.title }}</v-card-title>
      <v-card-text>{{ article.text }}</v-card-text>
    </v-card>
  </v-container>
</template>
