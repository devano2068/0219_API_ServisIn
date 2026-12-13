const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', '..', 'uploads')),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `bukti-${Date.now()}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  const diizinkan = ['.jpg', '.jpeg', '.png', '.pdf'];
  const ext = path.extname(file.originalname).toLowerCase();
  if (diizinkan.includes(ext)) cb(null, true);
  else cb(new Error('File harus berformat jpg, jpeg, png, atau pdf'));
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 2 * 1024 * 1024 } });

// Bungkus supaya error upload dikembalikan sebagai JSON 400
module.exports = (field) => (req, res, next) => {
  upload.single(field)(req, res, (err) => {
    if (err) return res.status(400).json({ message: err.message });
    next();
  });
};