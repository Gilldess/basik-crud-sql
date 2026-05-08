const { DataTypes } = require("sequelize");
const db = require("../config/db");

const Product = db.define("Product", {
    id_kelas: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    judul_kls: DataTypes.STRING,
    url_gambar: DataTypes.STRING,
    deskripsi: DataTypes.TEXT,
    harga: DataTypes.INTEGER,
    id_mentor: DataTypes.INTEGER,
    id_kategori: DataTypes.INTEGER
}, {
    tableName: 'product',
    timestamps: false
});

module.exports = Product