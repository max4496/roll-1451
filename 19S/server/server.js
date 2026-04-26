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

// Schema (Task)
const Task = mongoose.model("Task", {
  title: String,
  status: String   // pending / done
});

// ADD task
app.post("/add", async (req, res) => {
  await Task.create(req.body);
  res.send("Task Added");
});

// GET tasks
app.get("/get", async (req, res) => {
  res.json(await Task.find());
});

// UPDATE (mark done)
app.post("/update", async (req, res) => {
  await Task.findByIdAndUpdate(req.body.id, { status: "done" });
  res.send("Updated");
});

app.listen(3001, () => console.log("Server running"));