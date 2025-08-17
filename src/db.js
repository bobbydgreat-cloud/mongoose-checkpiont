// src/db.js
// --------------------------------------
// Centralized DB connection using Mongoose.
// Loads .env, connects once, and exports the connected mongoose instance.
// --------------------------------------
const mongoose = require("mongoose");
require("dotenv").config();

// Connect using the required options per checkpoint
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

module.exports = mongoose;
