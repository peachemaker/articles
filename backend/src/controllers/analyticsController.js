const { Comment, Article } = require('../../models');
const { Op, fn, col } = require('sequelize');

const getCommentsAnalytics = async (req, res) => {
    try {
        const { startDate, endDate } = req.query;
        const analytics = await Comment.findAll({
            attributes: [
                'articleId',
                [fn('COUNT', col('Comment.id')), 'commentsCount']
            ],
            where: {
                createdAt: {
                    [Op.gte]: new Date(`${startDate}T00:00:00`),
                    [Op.lt]: new Date(
                        new Date(`${endDate}T00:00:00`).getTime() + 24 * 60 * 60 * 1000
                    )
                }
            },
            include: [{
                model: Article,
                as: 'article',
                attributes: ['title']
            }],
            group: ['Comment.articleId', 'article.id']
        });
        res.json(analytics);
    } catch (error) {
        res.status(500).json({
            message: 'Ошибка при получении аналитики'
        });
    }
};
module.exports = {
    getCommentsAnalytics
};