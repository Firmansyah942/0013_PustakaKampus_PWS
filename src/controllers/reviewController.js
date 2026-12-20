const { Op } = require('sequelize');
const { Review, Book, User } = require('../models');

// Fitur 4: CRUDS Ulasan & Rating Buku
exports.createReview = async (req, res, next) => {
  try {
    const { book_id, rating, komentar } = req.body;
    const review = await Review.create({
      user_id: req.user.id,
      book_id,
      rating,
      komentar,
    });
    res.status(201).json({ success: true, message: 'Ulasan ditambahkan.', data: review });
  } catch (error) {
    next(error);
  }
};

exports.getAllReviews = async (req, res, next) => {
  try {
    const { search, book_id } = req.query;
    const where = {};
    if (book_id) where.book_id = book_id;
    if (search) where.komentar = { [Op.iLike]: `%${search}%` };

    const reviews = await Review.findAll({
      where,
      include: [
        { model: User, as: 'user', attributes: ['id', 'nama', 'nim'] },
        { model: Book, as: 'book', attributes: ['id', 'judul'] },
      ],
    });
    res.json({ success: true, total: reviews.length, data: reviews });
  } catch (error) {
    next(error);
  }
};

exports.getReviewById = async (req, res, next) => {
  try {
    const review = await Review.findByPk(req.params.id);
    if (!review) return res.status(404).json({ success: false, message: 'Ulasan tidak ditemukan.' });
    res.json({ success: true, data: review });
  } catch (error) {
    next(error);
  }
};

exports.updateReview = async (req, res, next) => {
  try {
    const review = await Review.findByPk(req.params.id);
    if (!review) return res.status(404).json({ success: false, message: 'Ulasan tidak ditemukan.' });
    if (review.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Tidak berhak mengubah ulasan ini.' });
    }
    await review.update(req.body);
    res.json({ success: true, message: 'Ulasan diperbarui.', data: review });
  } catch (error) {
    next(error);
  }
};

exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findByPk(req.params.id);
    if (!review) return res.status(404).json({ success: false, message: 'Ulasan tidak ditemukan.' });
    if (review.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Tidak berhak menghapus ulasan ini.' });
    }
    await review.destroy();
    res.json({ success: true, message: 'Ulasan dihapus.' });
  } catch (error) {
    next(error);
  }
};
