const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

// POST /api/auth/register  (khusus pelanggan baru)
exports.register = async (req, res) => {
  try {
    const { nama_lengkap, email, no_hp, password } = req.body;

    if (!nama_lengkap || !email || !password) {
      return res.status(400).json({ message: 'nama_lengkap, email, dan password wajib diisi' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password minimal 6 karakter' });
    }

    const sudahAda = await User.findOne({ where: { email } });
    if (sudahAda) {
      return res.status(409).json({ message: 'Email sudah terdaftar' });
    }

    const password_hash = await bcrypt.hash(password, 10);
    const user = await User.create({
      nama_lengkap,
      email,
      no_hp,
      password_hash,
      role: 'PELANGGAN',
    });

    return res.status(201).json({
      message: 'Registrasi berhasil',
      data: {
        id_user: user.id_user,
        nama_lengkap: user.nama_lengkap,
        email: user.email,
        no_hp: user.no_hp,
        role: user.role,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: 'Terjadi kesalahan server', error: err.message });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'email dan password wajib diisi' });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: 'Email atau password salah' });
    }

    const cocok = await bcrypt.compare(password, user.password_hash);
    if (!cocok) {
      return res.status(401).json({ message: 'Email atau password salah' });
    }

    const token = jwt.sign(
      { id_user: user.id_user, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
    );

    return res.json({
      message: 'Login berhasil',
      token,
      data: {
        id_user: user.id_user,
        nama_lengkap: user.nama_lengkap,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: 'Terjadi kesalahan server', error: err.message });
  }
};

// POST /api/auth/logout
// JWT bersifat stateless, jadi sesi diakhiri dengan menghapus token di aplikasi Android.
exports.logout = (req, res) => {
  return res.json({ message: 'Logout berhasil. Hapus token di sisi aplikasi.' });
};

// GET /api/auth/me  (untuk menguji token)
exports.me = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id_user, {
      attributes: ['id_user', 'nama_lengkap', 'email', 'no_hp', 'role'],
    });
    if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });
    return res.json({ data: user });
  } catch (err) {
    return res.status(500).json({ message: 'Terjadi kesalahan server', error: err.message });
  }
};