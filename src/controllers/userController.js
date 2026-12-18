const { Op } = require('sequelize');
const bcrypt = require('bcryptjs');
const { User } = require('../models');

// Fitur 5: CRUDS Manajemen Anggota Perpustakaan (Admin)
exports.createUser = async (req, res, next) => {
  try {
    const { nim, nama, email, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ nim, nama, email, password: hashedPassword, role });
    res.status(201).json({
      success: true,
      data: { id: user.id, nim: user.nim, nama: user.nama, email: user.email, role: user.role },
    });
  } catch (error) {
    next(error);
  }
};

exports.getAllUsers = async (req, res, next) => {
  try {
    const { search } = req.query;
    const where = search
      ? {
          [Op.or]: [
            { nama: { [Op.iLike]: `%${search}%` } },
            { nim: { [Op.iLike]: `%${search}%` } },
            { email: { [Op.iLike]: `%${search}%` } },
          ],
        }
      : {};

    const users = await User.findAll({
      where,
      attributes: { exclude: ['password', 'refresh_token'] },
    });
    res.json({ success: true, total: users.length, data: users });
  } catch (error) {
    next(error);
  }
};

exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password', 'refresh_token'] },
    });
    if (!user) return res.status(404).json({ success: false, message: 'Anggota tidak ditemukan.' });
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'Anggota tidak ditemukan.' });

    const payload = { ...req.body };
    if (payload.password) {
      payload.password = await bcrypt.hash(payload.password, 10);
    }
    await user.update(payload);
    res.json({ success: true, message: 'Data anggota diperbarui.' });
  } catch (error) {
    next(error);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'Anggota tidak ditemukan.' });
    await user.destroy();
    res.json({ success: true, message: 'Anggota dihapus.' });
  } catch (error) {
    next(error);
  }
};
