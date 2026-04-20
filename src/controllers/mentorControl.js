const db = require("../config/db");

const createMentor = async(req, res) => {
    try {
        const {mentor, gelar, urlavatar} =req.body;
        if (!mentor || !gelar || !urlavatar) {
            return res.status(400).json({
                message: "Semua field harus diisi"
            })
        }
        const [rows] = await db.query(
            "INSERT INTO tutor (nama, gelar_job, avatar) VALUES (?, ?, ?)",
            [mentor, gelar, urlavatar]
        );

        res.status(201).json({
            message: "Data berhasil ditambahkan",
            insertId: rows.insertId
        })

    } catch (error) {
     res.status(500).json({
        message: "Gagal menambahkan Data",
        error: error.message
     })   
    }
}

module.exports = {
    createMentor
}