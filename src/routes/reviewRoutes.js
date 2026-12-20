const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const { verifyToken } = require('../middlewares/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Reviews
 *   description: Fitur 4 - CRUDS Ulasan & Rating Buku
 */

/**
 * @swagger
 * /api/reviews:
 *   get:
 *     summary: Ambil semua ulasan buku (?book_id= atau ?search=)
 *     tags: [Reviews]
 *     responses:
 *       200:
 *         description: Daftar ulasan
 *   post:
 *     summary: Tambah ulasan buku
 *     tags: [Reviews]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [book_id, rating]
 *             properties:
 *               book_id: { type: integer, example: 1 }
 *               rating: { type: integer, minimum: 1, maximum: 5, example: 5 }
 *               komentar: { type: string, example: "Buku sangat membantu untuk belajar arsitektur backend." }
 *     responses:
 *       201:
 *         description: Ulasan berhasil dibuat
 */
router.get('/', reviewController.getAllReviews);
router.post('/', verifyToken, reviewController.createReview);
router.get('/:id', reviewController.getReviewById);
router.put('/:id', verifyToken, reviewController.updateReview);
router.delete('/:id', verifyToken, reviewController.deleteReview);

module.exports = router;
