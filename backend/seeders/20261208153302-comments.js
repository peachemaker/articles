'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Comments', [
      {
        text: 'Первый тестовый комментарий.',
        articleId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        text: 'Второй тестовый комментарий.',
        articleId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        text: 'Комментарий ко второй статье.',
        articleId: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Comments', null, {});
  }
};
