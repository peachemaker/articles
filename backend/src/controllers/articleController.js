const { Article } = require('../../models');
const getAllArticles = async (req, res) => {
    try {
        const articles = await Article.findAll();

        res.json(articles);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при получении статей' });
    }
};
const getArticleById = async (req, res) => {
    try {
        const article = await Article.findByPk(req.params.id);

        if (!article) {
            return res.status(404).json({ message: 'Статья не найдена' });
        }

        res.json(article);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при получении статьи' });
    }
};
const createArticle = async (req, res) => {
    try {
        const { title, text } = req.body;

        if (!title || !text) {
            return res.status(400).json({
                message: 'Заголовок и текст статьи обязательны'
            });
        }

        const article = await Article.create({ title, text });

        res.status(201).json(article);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при создании статьи' });
    }
};
const updateArticle = async (req, res) => {
    try {
        const article = await Article.findByPk(req.params.id);

        if (!article) {
            return res.status(404).json({ message: 'Статья не найдена' });
        }

        const { title, text } = req.body;

        if (!title || !text) {
            return res.status(400).json({
                message: 'Заголовок и текст статьи обязательны'
            });
        }

        await article.update({ title, text });

        res.json(article);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при обновлении статьи' });
    }
};
const deleteArticle = async (req, res) => {
    try {
        const article = await Article.findByPk(req.params.id);

        if (!article) {
            return res.status(404).json({ message: 'Статья не найдена' });
        }

        await article.destroy();

        res.json({ message: 'Статья удалена' });
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при удалении статьи' });
    }
};
module.exports = {
    getAllArticles,
    getArticleById,
    createArticle,
    updateArticle,
    deleteArticle
};