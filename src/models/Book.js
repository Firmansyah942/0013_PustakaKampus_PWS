const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Book = sequelize.define(
  'Book',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    kode_buku: {
      type: DataTypes.STRING(30),
      allowNull: false,
      unique: true,
    },
    judul: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    penulis: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    penerbit: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    tahun_terbit: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    stok: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    cover_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    category_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: 'books',
    timestamps: true,
  }
);

module.exports = Book;
