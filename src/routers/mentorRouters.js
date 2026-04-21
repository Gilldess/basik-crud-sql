const express = require("express");
const router = express.Router();
const { createMentor, getMentors, getDetailMentor, updateMentor, deletMentor } = require("../controllers/mentorControl");

router.post("/mentors", createMentor);
router.get("/mentors", getMentors);
router.get("/mentors/:id", getDetailMentor);
router.patch("/mentors/:id", updateMentor);
router.delete("/mentors/:id", deletMentor);

module.exports = router;