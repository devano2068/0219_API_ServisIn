const { Transaction, Booking, Service, User } = require('../models');

const METODE = ['TRANSFER', 'EWALLET', 'TUNAI'];

// POST /api/bookings/:id/payment  (PELANGGAN, multipart: metode_pembayaran + bukti)
exports.pay = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id, { include: [Transaction] });
    if (!booking) return res.status(404).json({ message: 'Pesanan tidak ditemukan' });
    if (booking.id_user !== req.user.id_user) {
      return res.status(403).json({ message: 'Anda tidak berhak membayar pesanan ini' });
    }
    if (booking.status_booking !== 'PENDING') {
      return res.status(409).json({ message: 'Hanya pesanan berstatus PENDING yang dapat dibayar' });
    }

    const { metode_pembayaran } = req.body;
    if (!METODE.includes(metode_pembayaran)) {
      return res.status(400).json({ message: 'metode_pembayaran harus TRANSFER, EWALLET, atau TUNAI' });
    }
    if (!req.file) {
      return res.status(400).json({ message: 'File bukti pembayaran wajib diunggah (field: bukti)' });
    }

    const path = `uploads/${req.file.filename}`;
    let trx = booking.Transaction;

    if (trx && trx.status_pembayaran !== 'FAILED') {
      return res.status(409).json({ message: 'Pesanan ini sudah memiliki pembayaran' });
    }

    if (trx) {
      // bayar ulang setelah ditolak Admin
      await trx.update({ metode_pembayaran, bukti_lokal_path: path, status_pembayaran: 'WAITING_VERIFICATION' });
    } else {
      trx = await Transaction.create({
        id_booking: booking.id_booking,
        kode_transaksi: `TRX-${Date.now()}-${booking.id_booking}`,
        jumlah_bayar: booking.total_biaya,
        metode_pembayaran,
        status_pembayaran: 'WAITING_VERIFICATION',
        bukti_lokal_path: path,
      });
    }

    return res.status(201).json({ message: 'Pembayaran tercatat, menunggu verifikasi Admin', data: trx });
  } catch (err) {
    return res.status(500).json({ message: 'Terjadi kesalahan server', error: err.message });
  }
};

// GET /api/transactions  (pelanggan: milik sendiri, admin: semua)
exports.getAll = async (req, res) => {
  try {
    const includeBooking = {
      model: Booking,
      include: [{ model: Service, attributes: ['nama_layanan'] }, { model: User, attributes: ['nama_lengkap', 'no_hp'] }],
    };
    if (req.user.role !== 'ADMIN') includeBooking.where = { id_user: req.user.id_user };

    const data = await Transaction.findAll({ include: [includeBooking], order: [['id_transaction', 'DESC']] });
    return res.json({ data });
  } catch (err) {
    return res.status(500).json({ message: 'Terjadi kesalahan server', error: err.message });
  }
};

// GET /api/transactions/:id
exports.getById = async (req, res) => {
  try {
    const trx = await Transaction.findByPk(req.params.id, {
      include: [{ model: Booking, include: [{ model: Service, attributes: ['nama_layanan'] }] }],
    });
    if (!trx) return res.status(404).json({ message: 'Transaksi tidak ditemukan' });
    if (req.user.role !== 'ADMIN' && trx.Booking.id_user !== req.user.id_user) {
      return res.status(403).json({ message: 'Anda tidak berhak melihat transaksi ini' });
    }
    return res.json({ data: trx });
  } catch (err) {
    return res.status(500).json({ message: 'Terjadi kesalahan server', error: err.message });
  }
};

// PATCH /api/transactions/:id/verify  (ADMIN, body: { "status": "PAID" | "FAILED" })
exports.verify = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['PAID', 'FAILED'].includes(status)) {
      return res.status(400).json({ message: 'status harus PAID atau FAILED' });
    }

    const trx = await Transaction.findByPk(req.params.id, { include: [Booking] });
    if (!trx) return res.status(404).json({ message: 'Transaksi tidak ditemukan' });
    if (trx.status_pembayaran !== 'WAITING_VERIFICATION') {
      return res.status(409).json({ message: 'Hanya transaksi WAITING_VERIFICATION yang dapat diverifikasi' });
    }

    if (status === 'PAID') {
      await trx.update({ status_pembayaran: 'PAID', paid_at: new Date() });
      await trx.Booking.update({ status_booking: 'CONFIRMED' });
    } else {
      await trx.update({ status_pembayaran: 'FAILED' });
    }

    return res.json({
      message: status === 'PAID' ? 'Pembayaran diverifikasi, pesanan CONFIRMED' : 'Pembayaran ditolak',
      data: trx,
    });
  } catch (err) {
    return res.status(500).json({ message: 'Terjadi kesalahan server', error: err.message });
  }
};