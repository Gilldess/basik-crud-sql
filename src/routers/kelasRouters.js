const express = require("express");
const router = express.Router();
const { createKelas, getKelas, getKelasById, updateKelas, deleteKelas } = require("../controllers/kelasControl");

router.post('/kelas', createKelas)
router.get('/kelas', getKelas)
router.get('/kelas/:id', getKelasById)
router.patch('/kelas/:id', updateKelas)
router.delete('/kelas/:id', deleteKelas)

module.exports = router