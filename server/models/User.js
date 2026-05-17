const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  name: String,
  phone: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["patient", "doctor"], default: "patient" },
  language: { type: String, default: "en" }, // 'en', 'te', 'hi'
}, { timestamps: true });
module.exports = mongoose.model("User", userSchema);