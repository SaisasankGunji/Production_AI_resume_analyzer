const express = require("express");
const app = express();
const userRoutes = require("./routes/user");
const resumeRoutes = require("./routes/resume");
const path = require("path");

require("dotenv").config();
require("./dbConnection");

app.use(express.json());

// API Routes
app.use("/api/user", userRoutes);
app.use("/api/resume", resumeRoutes);

// Serve static files
app.use(express.static(path.join(__dirname, "build")));

// ✅ FIX for Express v5
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

const PORT = 8000;
app.listen(PORT, () => console.log(`Backend is running on PORT ${PORT}`));

module.exports = app;
