const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const { verifyToken, authorizeRoles } = require('../middlewares/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Fitur 1 - CRUDS Kategori Buku
 */

/**
 * @swagger
 * /api/categories:
 *   get:
 *     summary: Ambil semua kategori buku (mendukung query ?search=)
 *     tags: [Categories]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Daftar kategori berhasil diambil
 *   post:
 *     summary: Tambah kategori buku baru (Admin)
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nama_kategori]
 *             properties:
 *               nama_kategori: { type: string, example: "Rekayasa Perangkat Lunak" }
 *               deskripsi: { type: string, example: "Buku teks pengembangan software" }
 *     responses:
 *       201:
 *         description: Kategori berhasil dibuat
 */
router.get('/', categoryController.getAllCategories);
router.post('/', verifyToken, authorizeRoles('admin'), categoryController.createCategory);

/**
 * @swagger
 * /api/categories/{id}:
 *   get:
 *     summary: Detail kategori berdasarkan ID
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Detail kategori
 *   put:
 *     summary: Update kategori buku (Admin)
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Kategori diperbarui
 *   delete:
 *     summary: Hapus kategori buku (Admin)
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Kategori dihapus
 */
router.get('/:id', categoryController.getCategoryById);
router.put('/:id', verifyToken, authorizeRoles('admin'), categoryController.updateCategory);
router.delete('/:id', verifyToken, authorizeRoles('admin'), categoryController.deleteCategory);

module.exports = router;
