const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// DB connect
mongoose.connect("mongodb://127.0.0.1:27017/appdb");

mongoose.connection.once("open", () => {
  console.log("Connected to DB");
});

// Schema (Complaint)
const Complaint = mongoose.model("Complaint", {
  name: String,
  issue: String,
  category: String
});

// ADD
app.post("/add", async (req, res) => {
  await Complaint.create(req.body);
  res.send("Added");
});

// GET
app.get("/get", async (req, res) => {
  res.json(await Complaint.find());
});

app.listen(3001, () => console.log("Server started"));