const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Booking = sequelize.define('Booking', {
  id_booking: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
  id_user: { type: DataTypes.BIGINT, allowNull: false },
  id_service: { type: DataTypes.BIGINT, allowNull: false },
  id_technician: { type: DataTypes.BIGINT, allowNull: true },
  tanggal_servis: { type: DataTypes.DATEONLY, allowNull: false },
  jam_servis: { type: DataTypes.TIME, allowNull: false },
  alamat_servis: { type: DataTypes.TEXT, allowNull: false },
  catatan: { type: DataTypes.TEXT, allowNull: true },
  total_biaya: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  status_booking: {
    type: DataTypes.ENUM('PENDING', 'CONFIRMED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'),
    allowNull: false,
    defaultValue: 'PENDING',
  },
}, {
  tableName: 'bookings',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = Booking;