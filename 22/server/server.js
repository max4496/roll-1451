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

// Schema (Vehicle)
const Vehicle = mongoose.model("Vehicle", {
  name: String,
  price: Number,
  details: String
});

// ADD vehicle
app.post("/add", async (req, res) => {
  await Vehicle.create(req.body);
  res.send("Vehicle Added");
});

// GET vehicles
app.get("/get", async (req, res) => {
  res.json(await Vehicle.find());
});

// start server
app.listen(3001, () => {
  console.log("Server running");
});