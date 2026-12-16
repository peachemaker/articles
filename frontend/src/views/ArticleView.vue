<script>
import api from "../services/api";

export default {
  data() {
    return {
      article: null,
      comments: [],
      commentText: "",
      editingCommentId: null,
    };
  },

  async mounted() {
    const response = await api.get(`/articles/${this.$route.params.id}`);
    this.article = response.data;
    const commentsResponse = await api.get(
      `/articles/${this.$route.params.id}/comments`,
    );

    this.comments = commentsResponse.data;
  },
  methods: {
    async createComment() {
      await api.post(`/articles/${this.$route.params.id}/comments`, {
        text: this.commentText,
      });

      this.commentText = "";

      const response = await api.get(
        `/articles/${this.$route.params.id}/comments`,
      );

      this.comments = response.data;
    },
    editComment(comment) {
      this.editingCommentId = comment.id;
      this.commentText = comment.text;
    },

    async updateComment() {
      await api.put(`/comments/${this.editingCommentId}`, {
        text: this.commentText,
      });

      this.editingCommentId = null;
      this.commentText = "";

      const response = await api.get(
        `/articles/${this.$route.params.id}/comments`,
      );

      this.comments = response.data;
    },
    async deleteComment(id) {
      await api.delete(`/comments/${id}`);

      if (this.editingCommentId === id) {
        this.editingCommentId = null;
        this.commentText = "";
      }

      const response = await api.get(
        `/articles/${this.$route.params.id}/comments`,
      );

      this.comments = response.data;
    },
  },
};
</script>
<template>
  <v-container v-if="article">
    <h1 class="mb-4">{{ article.title }}</h1>

    <v-card class="pa-4">
      <v-card-text>{{ article.text }}</v-card-text>
    </v-card>
    <h2 class="mt-6 mb-3">Комментарии</h2>
    <v-card class="mb-4 pa-4">
      <v-textarea v-model="commentText" label="Написать комментарий" />

      <v-btn v-if="!editingCommentId" color="primary" @click="createComment">
        Отправить
      </v-btn>

      <v-btn v-else color="success" @click="updateComment"> Сохранить </v-btn>

      <v-btn
        v-if="editingCommentId"
        @click="
          editingCommentId = null;
          commentText = '';
        "
      >
        Отмена
      </v-btn>
    </v-card>

    <v-card v-for="comment in comments" :key="comment.id" class="mb-3 pa-3">
      <v-card-text>{{ comment.text }}</v-card-text>
      <v-card-actions>
        <v-btn color="primary" @click="editComment(comment)">
          Редактировать
        </v-btn>
        <v-btn color="error" @click="deleteComment(comment.id)">
          Удалить
        </v-btn>
      </v-card-actions>
    </v-card>

    <v-btn class="mt-4" to="/"> Назад к статьям </v-btn>
  </v-container>
</template>
