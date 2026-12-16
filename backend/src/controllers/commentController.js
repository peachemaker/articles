const { Comment, Article } = require('../../models');
const getAllComments = async (req, res) => {
    try {
        const { articleId } = req.params;

        const comments = await Comment.findAll({
            where: { articleId }
        });

        res.json(comments);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при получении комментариев' });
    }
};
const getCommentById = async (req, res) => {
    try {
        const comment = await Comment.findByPk(req.params.id);

        if (!comment) {
            return res.status(404).json({ message: 'Комментарий не найден' });
        }

        res.json(comment);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при получении комментария' });
    }
};
const createComment = async (req, res) => {
    try {
        const { text } = req.body;
        const { articleId } = req.params;

        if (!text) {
            return res.status(400).json({
                message: 'Текст комментария обязателен'
            });
        }
        const article = await Article.findByPk(articleId);

        if (!article) {
            return res.status(404).json({
                message: 'Статья не найдена'
            });
        }

        const comment = await Comment.create({ text, articleId });

        res.status(201).json(comment);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при создании комментария' });
    }
};
const updateComment = async (req, res) => {
    try {
        const comment = await Comment.findByPk(req.params.id);

        if (!comment) {
            return res.status(404).json({ message: 'Комментарий не найден' });
        }

        const { text } = req.body;

        if (!text) {
            return res.status(400).json({
                message: 'Текст комментария обязателен'
            });
        }

        await comment.update({ text });

        res.json(comment);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при обновлении комментария' });
    }
};
const deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findByPk(req.params.id);

        if (!comment) {
            return res.status(404).json({ message: 'Комментарий не найден' });
        }

        await comment.destroy();

        res.json({ message: 'Комментарий удален' });
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при удалении комментария' });
    }
};
module.exports = {
    getCommentById,
    getAllComments,
    deleteComment,
    createComment,
    updateComment
};