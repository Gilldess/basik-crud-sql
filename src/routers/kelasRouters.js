const express = require("express");
const upload = require("../middleware/upload");
const router = express.Router();
const { authenticateToken, authorizeRole } = require("../middleware/authMiddleware");
const { createKelas, getKelas, getKelasById, updateKelas, deleteKelas } = require("../controllers/kelasControl");

router.post('/kelas',authenticateToken, authorizeRole(['mentor', 'admin']), upload.single('url_gambar'), createKelas)
router.get('/kelas',authenticateToken, getKelas)
router.get('/kelas/:id',authenticateToken, getKelasById)
router.patch('/kelas/:id',authenticateToken, authorizeRole(['mentor', 'admin']), upload.single('url_gambar'), updateKelas)
router.delete('/kelas/:id',authenticateToken, authorizeRole(['admin']), deleteKelas)

module.exports = router