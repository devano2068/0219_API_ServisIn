const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Service = sequelize.define('Service', {
  id_service: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
  nama_layanan: { type: DataTypes.STRING(120), allowNull: false },
  deskripsi: { type: DataTypes.TEXT },
  harga: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  estimasi_menit: { type: DataTypes.INTEGER },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
}, {
  tableName: 'services',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = Service;