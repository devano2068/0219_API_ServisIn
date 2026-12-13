module.exports = (...rolesDiizinkan) => (req, res, next) => {
  if (!req.user || !rolesDiizinkan.includes(req.user.role)) {
    return res.status(403).json({ message: 'Akses ditolak untuk role ini' });
  }
  next();
};