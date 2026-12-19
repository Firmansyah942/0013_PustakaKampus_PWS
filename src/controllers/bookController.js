const { Op } = require('sequelize');
const { Book, Category, Review } = require('../models');

// Fitur 2: CRUDS Katalog Buku + Upload Cover
exports.createBook = async (req, res, next) => {
  try {
    const { kode_buku, judul, penulis, penerbit, tahun_terbit, stok, category_id } = req.body;
    const cover_url = req.file ? `/uploads/${req.file.filename}` : req.body.cover_url || null;

    const book = await Book.create({
      kode_buku,
      judul,
      penulis,
      penerbit,
      tahun_terbit,
      stok: stok || 1,
      cover_url,
      category_id,
    });

    res.status(201).json({ success: true, message: 'Buku berhasil ditambahkan.', data: book });
  } catch (error) {
    next(error);
  }
};

exports.getAllBooks = async (req, res, next) => {
  try {
    const { search, category_id } = req.query;
    const where = {};

    if (search) {
      where[Op.or] = [
        { judul: { [Op.iLike]: `%${search}%` } },
        { penulis: { [Op.iLike]: `%${search}%` } },
        { kode_buku: { [Op.iLike]: `%${search}%` } },
      ];
    }
    if (category_id) {
      where.category_id = category_id;
    }

    const books = await Book.findAll({
      where,
      include: [
        { model: Category, as: 'category', attributes: ['id', 'nama_kategori'] },
        { model: Review, as: 'reviews', attributes: ['id', 'rating', 'komentar'] },
      ],
      order: [['createdAt', 'DESC']],
    });

    res.json({ success: true, total: books.length, data: books });
  } catch (error) {
    next(error);
  }
};

exports.getBookById = async (req, res, next) => {
  try {
    const book = await Book.findByPk(req.params.id, {
      include: [
        { model: Category, as: 'category' },
        { model: Review, as: 'reviews' },
      ],
    });
    if (!book) return res.status(404).json({ success: false, message: 'Buku tidak ditemukan.' });
    res.json({ success: true, data: book });
  } catch (error) {
    next(error);
  }
};

exports.updateBook = async (req, res, next) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Buku tidak ditemukan.' });

    const payload = { ...req.body };
    if (req.file) {
      payload.cover_url = `/uploads/${req.file.filename}`;
    }

    await book.update(payload);
    res.json({ success: true, message: 'Data buku diperbarui.', data: book });
  } catch (error) {
    next(error);
  }
};

exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Buku tidak ditemukan.' });
    await book.destroy();
    res.json({ success: true, message: 'Buku dihapus.' });
  } catch (error) {
    next(error);
  }
};
