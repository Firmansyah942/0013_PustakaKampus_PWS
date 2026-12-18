const { Op } = require('sequelize');
const { Category, Book } = require('../models');

// Fitur 1: CRUDS Kategori Buku
exports.createCategory = async (req, res, next) => {
  try {
    const { nama_kategori, deskripsi } = req.body;
    if (!nama_kategori) {
      return res.status(400).json({ success: false, message: 'Nama kategori wajib diisi.' });
    }
    const category = await Category.create({ nama_kategori, deskripsi });
    res.status(201).json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
};

exports.getAllCategories = async (req, res, next) => {
  try {
    const { search } = req.query;
    const where = search ? { nama_kategori: { [Op.iLike]: `%${search}%` } } : {};
    const categories = await Category.findAll({
      where,
      include: [{ model: Book, as: 'books', attributes: ['id', 'judul'] }],
    });
    res.json({ success: true, total: categories.length, data: categories });
  } catch (error) {
    next(error);
  }
};

exports.getCategoryById = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id, {
      include: [{ model: Book, as: 'books' }],
    });
    if (!category) return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan.' });
    res.json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
};

exports.updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan.' });
    await category.update(req.body);
    res.json({ success: true, message: 'Kategori diperbarui.', data: category });
  } catch (error) {
    next(error);
  }
};

exports.deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan.' });
    await category.destroy();
    res.json({ success: true, message: 'Kategori dihapus.' });
  } catch (error) {
    next(error);
  }
};
