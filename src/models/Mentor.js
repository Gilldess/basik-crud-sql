const { DataTypes } = require('sequelize');
const db = require('../config/db');

const Mentor = db.define('Mentor', {
    id_mentor: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nama: DataTypes.STRING,
    gelar_job: DataTypes.STRING,
    avatar: DataTypes.STRING
}, {
    tableName: 'tutor',
    timestamps: false
});

module.exports = Mentor;