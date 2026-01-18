const express = require("express");
const router = express.Router();
const checkPlagiarism = require("../controllers/checkPlagiarismController.js")

router.post("/check" , checkPlagiarism);

module.exports = router;