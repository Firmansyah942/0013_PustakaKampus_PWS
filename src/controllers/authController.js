const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

const generateTokens = (user) => {
  const payload = { id: user.id, nim: user.nim, email: user.email, role: user.role };
  const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
  });
  const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  });
  return { accessToken, refreshToken };
};

exports.register = async (req, res, next) => {
  try {
    const { nim, nama, email, password, role } = req.body;
    if (!nim || !nama || !email || !password) {
      return res.status(400).json({ success: false, message: 'Semua field wajib diisi.' });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ success: false, message: 'Email sudah terdaftar.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      nim,
      nama,
      email,
      password: hashedPassword,
      role: role === 'admin' ? 'admin' : 'mahasiswa',
    });

    res.status(201).json({
      success: true,
      message: 'Registrasi berhasil.',
      data: { id: user.id, nim: user.nim, nama: user.nama, email: user.email, role: user.role },
    });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Email atau password salah.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Email atau password salah.' });
    }

    const { accessToken, refreshToken } = generateTokens(user);
    await user.update({ refresh_token: refreshToken });

    res.json({
      success: true,
      message: 'Login berhasil.',
      accessToken,
      refreshToken,
      user: { id: user.id, nim: user.nim, nama: user.nama, email: user.email, role: user.role },
    });
  } catch (error) {
    next(error);
  }
};

exports.refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(401).json({ success: false, message: 'Refresh token wajib disertakan.' });
    }

    const user = await User.findOne({ where: { refresh_token: refreshToken } });
    if (!user) {
      return res.status(403).json({ success: false, message: 'Refresh token tidak valid.' });
    }

    jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET, async (err) => {
      if (err) {
        return res.status(403).json({ success: false, message: 'Refresh token kedaluwarsa.' });
      }
      const tokens = generateTokens(user);
      await user.update({ refresh_token: tokens.refreshToken });
      res.json({ success: true, ...tokens });
    });
  } catch (error) {
    next(error);
  }
};

exports.logout = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id);
    if (user) {
      await user.update({ refresh_token: null });
    }
    res.json({ success: true, message: 'Logout berhasil.' });
  } catch (error) {
    next(error);
  }
};
