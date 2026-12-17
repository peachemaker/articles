<script>
import api from "../services/api";
export default {
  data() {
    return {
      startDate: "",
      endDate: "",
      analytics: [],
    };
  },
  methods: {
    async fetchAnalytics() {
      const response = await api.get("/analytics/comments", {
        params: {
          startDate: this.startDate,
          endDate: this.endDate,
        },
      });

      this.analytics = response.data;
    },
  },
};
</script>
<template>
  <v-container>
    <h1 class="mb-4">Аналитика комментариев</h1>
    <v-btn to="/" class="mb-4"> К списку статей </v-btn>

    <v-row>
      <v-col cols="12" md="4">
        <v-text-field v-model="startDate" label="Начало периода" type="date" />
      </v-col>

      <v-col cols="12" md="4">
        <v-text-field v-model="endDate" label="Конец периода" type="date" />
      </v-col>

      <v-col cols="12" md="4">
        <v-btn color="primary" @click="fetchAnalytics">
          Получить аналитику
        </v-btn>
      </v-col>
    </v-row>
    <v-table>
      <thead>
        <tr>
          <th class="text-left">Статья</th>
          <th class="text-left">Количество комментариев</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="item in analytics" :key="item.articleId">
          <td class="text-left">{{ item.article.title }}</td>
          <td class="text-left">{{ item.commentsCount }}</td>
        </tr>
      </tbody>
      <p v-if="analytics.length === 0" class="mt-4">
        Нет данных за выбранный период
      </p>
    </v-table>
  </v-container>
</template>
