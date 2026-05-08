const { Sequelize } =require("sequelize")
require("dotenv").config();

const db = new Sequelize(
    process.env.DB_DATABASE,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
    host: process.env.DB_HOST,
    dialect: "mysql",
    logging: false,
    pool: {
        max: 7,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
})
const testConnection = async () => {
    try {
        await db.authenticate();
        console.log('Koneksi ke database berhasil (Sequelize).');
    } catch (error) {
        console.error('Tidak bisa terhubung ke database:', error);
    }
};

testConnection();

module.exports = db