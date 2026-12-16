const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Loan = sequelize.define(
  'Loan',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    book_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    tanggal_pinjam: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    tanggal_kembali_rencana: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    tanggal_kembali_aktual: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('dipinjam', 'dikembalikan', 'terlambat'),
      defaultValue: 'dipinjam',
    },
  },
  {
    tableName: 'loans',
    timestamps: true,
  }
);

module.exports = Loan;
