const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "http://localhost:5173", methods: ["GET", "POST"] }
});

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));
app.use("/api/symptoms", require("./routes/symptomRoutes"));
app.use("/api/medicine", require("./routes/medicineRoutes"));

// WebRTC Signaling
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join-room", (roomId) => {
    socket.join(roomId);
    socket.to(roomId).emit("user-connected", socket.id);
  });

  socket.on("offer", (data) => socket.to(data.room).emit("offer", data));
  socket.on("answer", (data) => socket.to(data.room).emit("answer", data));
  socket.on("ice-candidate", (data) => socket.to(data.room).emit("ice-candidate", data));

  socket.on("disconnect", () => console.log("User disconnected:", socket.id));
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => server.listen(5000, () => console.log("Server running on port 5000")))
  .catch(err => console.error(err));