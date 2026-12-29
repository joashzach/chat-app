const express = require("express");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/authRoutes");

const app = express();

// MIDDLEWARE
app.use(express.json());
app.use(cookieParser());

// ROUTES
app.use("/api/auth", authRoutes);

module.exports = app;
