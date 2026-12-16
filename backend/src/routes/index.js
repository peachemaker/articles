const express = require('express');
const articleController = require('../controllers/articleController');
const commentController = require('../controllers/commentController');
const analyticsController = require('../controllers/analyticsController');
const router = express.Router();

router.get('/articles', articleController.getAllArticles);
router.get('/articles/:id', articleController.getArticleById);
router.post('/articles', articleController.createArticle);
router.put('/articles/:id', articleController.updateArticle);
router.delete('/articles/:id', articleController.deleteArticle);

router.get('/articles/:articleId/comments', commentController.getAllComments);
router.get('/comments/:id', commentController.getCommentById);
router.post('/articles/:articleId/comments', commentController.createComment);
router.put('/comments/:id', commentController.updateComment);
router.delete('/comments/:id', commentController.deleteComment);

router.get('/analytics/comments', analyticsController.getCommentsAnalytics);

router.get('/health', (req, res) => {
    res.json({
        status: 'ok'
    });
});

module.exports = router;
