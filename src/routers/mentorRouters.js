const express = require("express");
const router = express.Router();
const { createMentor } = require("../controllers/mentorControl");

router.post("/mentors", createMentor);

module.exports = router;