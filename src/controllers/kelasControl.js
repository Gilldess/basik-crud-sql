const Product = require("../models/Product");
const { Op } = require("sequelize");

const createKelas = async (req, res) =>{
    try {
        const { judul_kls, deskripsi, harga, id_mentor, id_kategori }=req.body;
        if (!req.file) {
            return res.status(400).json({
                message: "Gambar harus diisi"
            })
        }
        if (!judul_kls || !harga) {
            return res.status(400).json({
                message: "Semua field harus diisi"
            })
        }
        const result = await Product.create({judul_kls, url_gambar: req.file.filename, deskripsi, harga, id_mentor, id_kategori});
        res.status(201).json({
            message: "Data berhasil ditambahkan",
            data: result
        })  
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Server lagi bermasalah",
            suscess: false
        })
    }
}

const getKelas = async (req, res) => {
    try {
        const {search, category, sort} = req.query;
        let condition = {};
        if (search) {
            condition.judul_kls ={[Op.like]: `%${search}%`};
        }
        if (category) {
            condition.id_kategori = category;
        }
        const order = sort ? [[sort, "ASC"]] : [["id_kelas", "DESC"]];
        const rows = await Product.findAll({where: condition, order});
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
const getKelasById = async (req, res) => {
    try {
        const data = await Product.findByPk(req.params.id);
        if (!data) {
            return res.status(404).json({
                message: "Kelas tidak ditemukan"
            })
        }
        res.status(200).json({data: data});
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Server lagi bermasalah",
            suscess: false
        })
    }
}

const updateKelas =async (req, res) =>{
    try {
        const {id} = req.params;

        let uploadData = {...req.body};
        if (req.file) {
            uploadData.url_gambar = req.file.filename;
        }
        const [updated] = await Product.update(uploadData, {
            where: {
                id_kelas: id
            }
        })
        if (updated === 0) return res.status(404).json({
            message: "Kelas tidak ditemukan"
        })
        res.status(200).json({
            message: "Data berhasil diupdate"
        })
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Server lagi bermasalah",
            suscess: false
        })
    }
}

const deleteKelas = async (req, res) => {
    try {
        const deleted = await Product.destroy({where: {id_kelas: req.params.id}});
        if (!deleted) return res.status(404).json({
            message: "Kelas tidak ditemukan"
        })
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
    createKelas,
    getKelas,
    getKelasById,
    updateKelas,
    deleteKelas
}