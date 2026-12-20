const express = require('express');
const router = express.Router();
const loanController = require('../controllers/loanController');
const { verifyToken, authorizeRoles } = require('../middlewares/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Loans
 *   description: Fitur 3 - CRUDS Peminjaman & Pengembalian Buku
 */

/**
 * @swagger
 * /api/loans:
 *   get:
 *     summary: Ambil riwayat peminjaman (mendukung ?status= dan ?search=)
 *     tags: [Loans]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [dipinjam, dikembalikan, terlambat] }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Daftar peminjaman
 *   post:
 *     summary: Ajukan peminjaman buku baru
 *     tags: [Loans]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [book_id, tanggal_kembali_rencana]
 *             properties:
 *               book_id: { type: integer, example: 1 }
 *               tanggal_kembali_rencana: { type: string, format: date, example: "2026-12-21" }
 *     responses:
 *       201:
 *         description: Peminjaman berhasil
 */
router.get('/', verifyToken, loanController.getAllLoans);
router.post('/', verifyToken, loanController.createLoan);
router.get('/:id', verifyToken, loanController.getLoanById);
router.put('/:id', verifyToken, authorizeRoles('admin'), loanController.updateLoan);
router.delete('/:id', verifyToken, authorizeRoles('admin'), loanController.deleteLoan);

module.exports = router;
