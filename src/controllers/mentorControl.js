const e = require("express");
const db = require("../config/db");

const createMentor = async(req, res) => {
    try {
        const {mentor, gelar, urlavatar} =req.body;
        if (!mentor || !gelar || !urlavatar) {
            return res.status(400).json({
                message: "Semua field harus diisi"
            })
        }
        const [result] = await db.query(
            "INSERT INTO tutor (nama, gelar_job, avatar) VALUES (?, ?, ?)",
            [mentor, gelar, urlavatar]
        );

        res.status(201).json({
            message: "Data berhasil ditambahkan",
            data: result.insertId
        })

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            suscess: false,
            message: "Server lagi bermasalah",
        })   
    }
}

const getMentors = async (req, res) => {
    try {
        const [rows]=await db.query("SELECT * FROM tutor");
        res.status(200).json({
            data: rows
        })
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Server lagi bermasalah",
            suscess: false
        })
    }
}

const getDetailMentor = async (req, res) => {
    try {
        const {id}=req.params;
        const [rows] = await db.query('select * from tutor where id_mentor=?', [id])
        if (rows.length === 0) {
            return res.status(404).json({
                message: "Metor tidak ditemukan"
            })
        }
        res.status(200).json({
            data: rows[0]
        })
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Server lagi bermasalah",
            suscess: false
        })
    }
}

const updateMentor = async (req, res) => {
    try {
        const {id} =req.params;
        const {mentor, gelar, urlavatar} =req.body;

        if (!mentor && !gelar && !urlavatar) {
            return res.status(400).json({
                message: "Semua field harus diisi"
            })
        }

        const [rows] = await db.query('select * from tutor where id_mentor=?', [id]);
        if (rows.length === 0) {
            return res.status(404).json({
                message: "Metor tidak ditemukan"
            }) 
        }

        const dataLama = rows[0];
        const dataBaru = {
            id: id,
            mentor: mentor || dataLama.mentor,
            gelar: gelar || dataLama.gelar_job,
            urlavatar: urlavatar || dataLama.avatar
        }
        await db.query('UPDATE tutor SET nama=?, gelar_job=?, avatar=? WHERE id_mentor=?', [dataBaru.mentor, dataBaru.gelar, dataBaru.urlavatar, id]);

        res.status(200).json({
            message: "Data berhasil diupdate",
            data: dataBaru
        })

} catch (error) {
    console.error(error.message);
    res.status(500).json({
            message: "Server lagi bermasalah",
            suscess: false
        })
    }
}

const deletMentor = async (req, res) => {
    try {
        const {id} = req.params;
        const [rows] = await db.query('delete from tutor where id_mentor=?', [id])
        if (rows.affectedRows === 0) {
            return res.status(404).json({
                message: "Mentor tidak ditemukan"
            })
        }
        res.status(200).json({
            message: "Data berhasil dihapus"
        })
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Server lagi bermasalah",
            suscess: false
        })
    }
}

module.exports = {
    createMentor,
    getMentors,
    getDetailMentor,
    updateMentor,
    deletMentor
}