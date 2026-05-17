const mongoose = require("mongoose");
const medicineSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  medicines: [String],
  deliveryStatus: { type: String, enum: ["ordered", "shipped", "delivered"], default: "ordered" },
  address: String,
}, { timestamps: true });
module.exports = mongoose.model("Medicine", medicineSchema);