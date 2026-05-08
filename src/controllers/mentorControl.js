const Mentor = require('../models/Mentor');

const createMentor = async (req, res) => {
    try {
        const { mentor, gelar, urlavatar } = req.body;     
        if (!mentor || !gelar || !urlavatar) {
            return res.status(400).json({ message: "Semua field harus diisi" });
        }
        const result = await Mentor.create({
            nama: mentor,
            gelar_job: gelar,
            avatar: urlavatar
        });
        res.status(201).json({
            message: "Data berhasil ditambahkan",
            data: result
        });
    } catch (error) {
        res.status(500).json({ message: "Server lagi bermasalah", error: error.message });
    }
}

const getMentors = async (req, res) => {
    try {
        const rows = await Mentor.findAll();
        res.status(200).json({ data: rows });
    } catch (error) {
        res.status(500).json({ message: "Server lagi bermasalah" });
    }
}

const getDetailMentor = async (req, res) => {
    try {
        const { id } = req.params;
        const mentor = await Mentor.findByPk(id);  
        if (!mentor) {
            return res.status(404).json({ message: "Mentor tidak ditemukan" });
        } 
        res.status(200).json({ data: mentor });
    } catch (error) {
        res.status(500).json({ message: "Server lagi bermasalah" });
    }
}

const updateMentor = async (req, res) => {
    try {
        const { id } = req.params;
        const { mentor, gelar, urlavatar } = req.body;
        if (!mentor && !gelar && !urlavatar) {
            return res.status(400).json({ message: "Masukkan perubahan data" });
        }
        const [updated] = await Mentor.update({
            nama: mentor,
            gelar_job: gelar,
            avatar: urlavatar
        }, {
            where: { id_mentor: id }
        });
        if (updated === 0) {
            return res.status(404).json({ message: "Mentor tidak ditemukan" });
        }
        res.status(200).json({ message: "Data berhasil diupdate" });
    } catch (error) {
        res.status(500).json({ message: "Server lagi bermasalah" });
    }
}
const deletMentor = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Mentor.destroy({
            where: { id_mentor: id }
        });

        if (!deleted) {
            return res.status(404).json({ message: "Mentor tidak ditemukan" });
        }

        res.status(200).json({ message: "Data berhasil dihapus" });
    } catch (error) {
        res.status(500).json({ message: "Server lagi bermasalah" });
    }
}

module.exports = {
    createMentor,
    getMentors,
    getDetailMentor,
    updateMentor,
    deletMentor
};