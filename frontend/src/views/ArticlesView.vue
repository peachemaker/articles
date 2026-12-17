<script>
import api from "../services/api";

export default {
  data() {
    return {
      title: "",
      text: "",
      editingArticleId: null,
    };
  },

  computed: {
    articles() {
      return this.$store.state.articles;
    },
  },

  methods: {
    async createArticle() {
      await api.post("/articles", {
        title: this.title,
        text: this.text,
      });

      this.title = "";
      this.text = "";

      await this.$store.dispatch("fetchArticles");
    },
    editArticle(article) {
      this.editingArticleId = article.id;
      this.title = article.title;
      this.text = article.text;
    },
    async updateArticle() {
      await api.put(`/articles/${this.editingArticleId}`, {
        title: this.title,
        text: this.text,
      });

      this.editingArticleId = null;
      this.title = "";
      this.text = "";

      await this.$store.dispatch("fetchArticles");
    },
    async deleteArticle(id) {
      await api.delete(`/articles/${id}`);

      if (this.editingArticleId === id) {
        this.editingArticleId = null;
        this.title = "";
        this.text = "";
      }

      await this.$store.dispatch("fetchArticles");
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

    <v-btn color="primary" to="/analytics" class="mb-4">
      Аналитика комментариев
    </v-btn>
    <v-card class="mb-4 pa-4">
      <v-card-title>
        {{ editingArticleId ? "Редактировать статью" : "Добавить статью" }}
      </v-card-title>

      <v-text-field v-model="title" label="Заголовок" />

      <v-textarea v-model="text" label="Текст статьи" />

      <v-btn v-if="!editingArticleId" color="primary" @click="createArticle">
        Добавить
      </v-btn>

      <v-btn v-else color="success" @click="updateArticle"> Сохранить </v-btn>

      <v-btn
        v-if="editingArticleId"
        @click="
          editingArticleId = null;
          title = '';
          text = '';
        "
      >
        Отмена
      </v-btn>
    </v-card>
    <v-card v-for="article in articles" :key="article.id" class="mb-3">
      <v-card-title>
        <router-link :to="`/articles/${article.id}`">
          {{ article.title }}
        </router-link>
      </v-card-title>
      <v-card-text>{{ article.text }}</v-card-text>
      <v-card-actions>
        <v-btn color="primary" @click="editArticle(article)">
          Редактировать
        </v-btn>
        <v-btn color="error" @click="deleteArticle(article.id)">
          Удалить
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
