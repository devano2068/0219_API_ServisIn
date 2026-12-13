const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Transaction = sequelize.define('Transaction', {
  id_transaction: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
  id_booking: { type: DataTypes.BIGINT, allowNull: false, unique: true },
  kode_transaksi: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  jumlah_bayar: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  metode_pembayaran: { type: DataTypes.ENUM('TRANSFER', 'EWALLET', 'TUNAI'), allowNull: false },
  status_pembayaran: {
    type: DataTypes.ENUM('UNPAID', 'WAITING_VERIFICATION', 'PAID', 'FAILED'),
    allowNull: false,
    defaultValue: 'UNPAID',
  },
  bukti_lokal_path: { type: DataTypes.STRING(255), allowNull: true },
  paid_at: { type: DataTypes.DATE, allowNull: true },
}, {
  tableName: 'transactions',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
});

module.exports = Transaction;