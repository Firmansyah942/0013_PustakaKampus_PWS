const { Op } = require('sequelize');
const { Loan, Book, User } = require('../models');

// Fitur 3: CRUDS Peminjaman Buku
exports.createLoan = async (req, res, next) => {
  try {
    const { book_id, tanggal_kembali_rencana } = req.body;
    const user_id = req.user.id;

    const book = await Book.findByPk(book_id);
    if (!book) return res.status(404).json({ success: false, message: 'Buku tidak ditemukan.' });
    if (book.stok <= 0) {
      return res.status(400).json({ success: false, message: 'Stok buku habis.' });
    }

    const loan = await Loan.create({
      user_id,
      book_id,
      tanggal_kembali_rencana,
      status: 'dipinjam',
    });

    await book.update({ stok: book.stok - 1 });
    res.status(201).json({ success: true, message: 'Peminjaman berhasil dicatat.', data: loan });
  } catch (error) {
    next(error);
  }
};

exports.getAllLoans = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const where = {};

    if (req.user.role !== 'admin') {
      where.user_id = req.user.id;
    }
    if (status) {
      where.status = status;
    }

    const loans = await Loan.findAll({
      where,
      include: [
        { model: User, as: 'user', attributes: ['id', 'nim', 'nama'] },
        {
          model: Book,
          as: 'book',
          attributes: ['id', 'kode_buku', 'judul'],
          where: search ? { judul: { [Op.iLike]: `%${search}%` } } : undefined,
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    res.json({ success: true, total: loans.length, data: loans });
  } catch (error) {
    next(error);
  }
};

exports.getLoanById = async (req, res, next) => {
  try {
    const loan = await Loan.findByPk(req.params.id, {
      include: [
        { model: User, as: 'user', attributes: ['id', 'nim', 'nama'] },
        { model: Book, as: 'book' },
      ],
    });
    if (!loan) return res.status(404).json({ success: false, message: 'Data peminjaman tidak ditemukan.' });
    res.json({ success: true, data: loan });
  } catch (error) {
    next(error);
  }
};

exports.updateLoan = async (req, res, next) => {
  try {
    const loan = await Loan.findByPk(req.params.id);
    if (!loan) return res.status(404).json({ success: false, message: 'Data peminjaman tidak ditemukan.' });

    const { status, tanggal_kembali_aktual } = req.body;
    if (status === 'dikembalikan' && loan.status !== 'dikembalikan') {
      const book = await Book.findByPk(loan.book_id);
      if (book) await book.update({ stok: book.stok + 1 });
    }

    await loan.update({
      status: status || loan.status,
      tanggal_kembali_aktual: tanggal_kembali_aktual || new Date().toISOString().split('T')[0],
    });

    res.json({ success: true, message: 'Status peminjaman diperbarui.', data: loan });
  } catch (error) {
    next(error);
  }
};

exports.deleteLoan = async (req, res, next) => {
  try {
    const loan = await Loan.findByPk(req.params.id);
    if (!loan) return res.status(404).json({ success: false, message: 'Data peminjaman tidak ditemukan.' });
    await loan.destroy();
    res.json({ success: true, message: 'Riwayat peminjaman dihapus.' });
  } catch (error) {
    next(error);
  }
};
