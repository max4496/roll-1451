const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// connect DB
mongoose.connect("mongodb://127.0.0.1:27017/appdb");

mongoose.connection.once("open", () => {
  console.log("DB Connected");
});

// Schema (Appointment)
const Appointment = mongoose.model("Appointment", {
  service: String,
  name: String,
  date: String,
  time: String
});

// ADD booking
app.post("/add", async (req, res) => {
  await Appointment.create(req.body);
  res.send("Booked");
});

// GET bookings
app.get("/get", async (req, res) => {
  res.json(await Appointment.find());
});

app.listen(3001, () => console.log("Server running"));