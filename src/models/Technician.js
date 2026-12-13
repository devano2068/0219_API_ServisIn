const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Technician = sequelize.define('Technician', {
  id_technician: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
  nama_teknisi: { type: DataTypes.STRING(120), allowNull: false },
  spesialisasi: { type: DataTypes.STRING(100) },
  no_hp: { type: DataTypes.STRING(20) },
  status_ketersediaan: {
    type: DataTypes.ENUM('AVAILABLE', 'ASSIGNED', 'INACTIVE'),
    allowNull: false,
    defaultValue: 'AVAILABLE',
  },
}, {
  tableName: 'technicians',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
});

module.exports = Technician;