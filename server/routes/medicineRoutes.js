const express = require("express");
const router = express.Router();
const Medicine = require("../models/Medicine");

router.post("/order", async (req, res) => {
  try {
    const { patientId, medicines, address } = req.body;
    const order = await Medicine.create({ patient: patientId, medicines, address });
    res.json({ message: "Order placed!", order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch("/:id/status", async (req, res) => {
  try {
    const order = await Medicine.findByIdAndUpdate(
      req.params.id,
      { deliveryStatus: req.body.status },
      { new: true }
    );
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/patient/:id", async (req, res) => {
  try {
    const orders = await Medicine.find({ patient: req.params.id });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;