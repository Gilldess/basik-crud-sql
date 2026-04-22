const db =require('../config/db');

const createKelas =async (req, res) =>{
    try {
        const { judul_kls, url_gambar, deskripsi, harga, id_mentor, id_kategori }=req.body;
        if (!judul_kls || !url_gambar || !deskripsi || !harga || !id_mentor || !id_kategori) {
            return res.status(400).json({
                message: "Semua field harus diisi"
            })
        }
        const [mentorRows] = await db.query('select * from tutor where id_mentor=?', [id_mentor]);
        const [kategoriRows] = await db.query('select * from kategori where id_kategori=?', [id_kategori]);
        if (mentorRows.length === 0 ) {
            return res.status(404).json({
                message: "Mentor Id tidak ditemukan"
            })
        }
        if (kategoriRows.length === 0 ) {
            return res.status(404).json({
                message: "Kategori Id tidak ditemukan"
            })
        }
        const [result] = await db.query('insert into product (judul_kls, url_gambar, deskripsi, harga, id_mentor, id_kategori) values (?,?,?,?,?,?)', [judul_kls, url_gambar, deskripsi, harga,id_mentor,id_kategori]);

        res.status(201).json({
            message: "Data berhasil ditambahkan",
            data: result.insertId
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
        const [rows] = await db.query('select * from product');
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
        const { id }= req.params;
        const [rows] = await db.query('select * from product where id_kelas=?', [id]);
        if (rows.length === 0) {
            return res.status(404).json({
                message: "Kelas tidak ditemukan"
            })
        }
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

const updateKelas =async (req, res) =>{
    try {
        const {id} = req.params;
        const {judul_kls, url_gambar, deskripsi, harga, id_mentor, id_kategori} = req.body;

        if (!judul_kls && !url_gambar && !deskripsi && !harga && !id_mentor && !id_kategori) {
            return res.status(400).json({
                message: "Masukan perubahan data"
            })
        }
        const [rows] = await db.query('select * from product where id_kelas=?', [id]);
        if (rows.length === 0) {
            return res.status(404).json({
                message: "Kelas tidak ditemukan"
            })
        }
        const dataLama = rows[0]
        const dataBaru = {
            id: id,
            judul_kls: judul_kls || dataLama.judul_kls,
            url_gambar: url_gambar || dataLama.url_gambar,
            deskripsi: deskripsi || dataLama.deskripsi,
            harga: harga || dataLama.harga,
            id_mentor: id_mentor || dataLama.id_mentor,
            id_kategori: id_kategori || dataLama.id_kategori
        }
        await db.query('update product set judul_kls=?, url_gambar=? , deskripsi=?, harga=?, id_mentor=?, id_kategori=? where id_kelas=?', [dataBaru.judul_kls, dataBaru.url_gambar, dataBaru.deskripsi, dataBaru.harga, dataBaru.id_mentor, dataBaru.id_kategori, id]);
        res.status(200).json({
            message: "Data berhasil diupdate",
            data: dataBaru
        })


    } catch {
        console.error(error.message);
        res.status(500).json({
            message: "Server lagi bermasalah",
            suscess: false
        })
    }
}

const deleteKelas = async (req, res) => {
    try {
        const {id} =req.params;
        const [rows] = await db.query('delete from product where id_kelas=?', [id]);
        if (rows.affectedRows === 0) {
            return res.status(404).json({
                message: "Kelas tidak ditemukan"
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
    createKelas,
    getKelas,
    getKelasById,
    updateKelas,
    deleteKelas
}