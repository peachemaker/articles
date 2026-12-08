'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Articles', [
      {
        title: 'Первая статья',
        text: 'Текст первой тестовой статьи.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Вторая статья',
        text: 'Текст второй тестовой статьи.',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Articles', null, {});
  }
};
