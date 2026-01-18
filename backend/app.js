const express = require('express')
const cors = require("cors")
const app = express();
const plagiarismRoutes = require("./routes/plagiarismRoutes.js")

app.use(cors());
app.use(express.json());
app.use("/api/plagiarism" , plagiarismRoutes);

module.exports = app;