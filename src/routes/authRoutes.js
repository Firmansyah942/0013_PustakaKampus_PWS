const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { verifyToken } = require('../middlewares/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Manajemen Autentikasi & Token JWT
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Registrasi akun mahasiswa/admin baru
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nim, nama, email, password]
 *             properties:
 *               nim: { type: string, example: "20240140013" }
 *               nama: { type: string, example: "Firmansyah" }
 *               email: { type: string, example: "firmansyah@umy.ac.id" }
 *               password: { type: string, example: "rahasia123" }
 *               role: { type: string, enum: [mahasiswa, admin], example: "mahasiswa" }
 *     responses:
 *       201:
 *         description: Registrasi berhasil
 */
router.post('/register', authController.register);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login untuk mendapatkan Access Token & Refresh Token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, example: "firmansyah@umy.ac.id" }
 *               password: { type: string, example: "rahasia123" }
 *     responses:
 *       200:
 *         description: Login berhasil
 */
router.post('/login', authController.login);

/**
 * @swagger
 * /api/auth/refresh:
 *   post:
 *     summary: Perbarui Access Token menggunakan Refresh Token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [refreshToken]
 *             properties:
 *               refreshToken: { type: string }
 *     responses:
 *       200:
 *         description: Token diperbarui
 */
router.post('/refresh', authController.refreshToken);

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: Logout dan hapus Refresh Token
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logout berhasil
 */
router.post('/logout', verifyToken, authController.logout);

module.exports = router;
