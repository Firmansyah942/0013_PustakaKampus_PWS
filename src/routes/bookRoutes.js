const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const { verifyToken, authorizeRoles } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

/**
 * @swagger
 * tags:
 *   name: Books
 *   description: Fitur 2 - CRUDS Katalog Buku & Upload Cover
 */

/**
 * @swagger
 * /api/books:
 *   get:
 *     summary: Ambil daftar buku (mendukung ?search= dan ?category_id=)
 *     tags: [Books]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *       - in: query
 *         name: category_id
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Daftar buku
 *   post:
 *     summary: Tambah buku baru beserta upload cover (Admin)
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [kode_buku, judul, penulis, penerbit, tahun_terbit, category_id]
 *             properties:
 *               kode_buku: { type: string, example: "BK-001" }
 *               judul: { type: string, example: "Clean Architecture" }
 *               penulis: { type: string, example: "Robert C. Martin" }
 *               penerbit: { type: string, example: "Pearson" }
 *               tahun_terbit: { type: integer, example: 2017 }
 *               stok: { type: integer, example: 5 }
 *               category_id: { type: integer, example: 1 }
 *               cover: { type: string, format: binary }
 *     responses:
 *       201:
 *         description: Buku ditambahkan
 */
router.get('/', bookController.getAllBooks);
router.post('/', verifyToken, authorizeRoles('admin'), upload.single('cover'), bookController.createBook);

router.get('/:id', bookController.getBookById);
router.put('/:id', verifyToken, authorizeRoles('admin'), upload.single('cover'), bookController.updateBook);
router.delete('/:id', verifyToken, authorizeRoles('admin'), bookController.deleteBook);

module.exports = router;
