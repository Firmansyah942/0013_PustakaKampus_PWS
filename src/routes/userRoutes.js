const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { verifyToken, authorizeRoles } = require('../middlewares/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Fitur 5 - CRUDS Manajemen Anggota Perpustakaan (Admin Only)
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Ambil semua anggota perpustakaan (mendukung ?search=)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Daftar anggota
 *   post:
 *     summary: Tambah anggota baru oleh Admin
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Anggota ditambahkan
 */
router.get('/', verifyToken, authorizeRoles('admin'), userController.getAllUsers);
router.post('/', verifyToken, authorizeRoles('admin'), userController.createUser);
router.get('/:id', verifyToken, authorizeRoles('admin'), userController.getUserById);
router.put('/:id', verifyToken, authorizeRoles('admin'), userController.updateUser);
router.delete('/:id', verifyToken, authorizeRoles('admin'), userController.deleteUser);

module.exports = router;
