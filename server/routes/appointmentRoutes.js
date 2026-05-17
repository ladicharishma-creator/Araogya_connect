const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");

router.post("/book", async (req, res) => {
  try {
    const { patient, doctor, date, symptoms, aiDiagnosis } = req.body;
    const roomId = "room_" + Date.now();
    const appointment = await Appointment.create({
      patient, doctor, date, symptoms, aiDiagnosis, roomId
    });
    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/patient/:id", async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.params.id })
      .populate("doctor", "name phone");
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/doctor/:id", async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctor: req.params.id })
      .populate("patient", "name phone");
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;