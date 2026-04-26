// Node.js + Express backend

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

// connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/appdb");

mongoose.connection.once("open", () => {
  console.log("DB Connected");
});

// Schema
const Booking = mongoose.model("Booking", {
  item: String,
  name: String,
  days: Number
});

// API → ADD booking
app.post("/add", async (req, res) => {
  await Booking.create(req.body);
  res.send("Booked");
});

// API → GET bookings
app.get("/get", async (req, res) => {
  res.json(await Booking.find());
});

// Start server
app.listen(3001, () => {
  console.log("Server running on 3001");
});