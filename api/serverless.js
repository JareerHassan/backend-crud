const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const serverless = require("serverless-http");
require("dotenv").config();

const userRoutes = require("../routes/userRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB (only once)
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// Routes
app.use("/api/users", userRoutes);

module.exports = app;
module.exports.handler = serverless(app);
