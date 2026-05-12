const express = require("express");
const router = express.Router();
const { authenticateToken, authorizeRole } = require("../middleware/authMiddleware");
const { createMentor, getMentors, getDetailMentor, updateMentor, deletMentor } = require("../controllers/mentorControl");

router.post("/mentors",authenticateToken, authorizeRole(['admin']), createMentor);
router.get("/mentors",authenticateToken, getMentors);
router.get("/mentors/:id",authenticateToken, getDetailMentor);
router.patch("/mentors/:id",authenticateToken, authorizeRole(['admin']), updateMentor);
router.delete("/mentors/:id",authenticateToken, authorizeRole(['admin']), deletMentor);

module.exports = router;