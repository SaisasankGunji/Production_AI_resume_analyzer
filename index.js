const express = require("express");
const app = express();
const userRoutes = require("./routes/user");
const resumeRoutes = require("./routes/resume");
const cors = require("cors");
const path = require("path");

require("dotenv").config();
require("./dbConnection");

app.use(express.json());
app.use(
  cors({
    credentials: true,
    origin: process.env.FRONTEND_URL,
  }),
);

app.use("/api/user", userRoutes);
app.use("/api/resume", resumeRoutes);

// app.get("/", (req, res) => {
//   res.status(200).json({ message: "Welcome to backend" });
// });

// Serve static files from the React app's build folder
app.use(express.static(path.join(__dirname, "build")));

//Handle React routing, return index.html for all other requests
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Backend is running on PORT ${PORT}`));

module.exports = app;
