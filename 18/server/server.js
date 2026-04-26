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

// Schema (Feedback)
const Feedback = mongoose.model("Feedback", {
  name: String,
  subject: String,
  message: String
});

// ADD feedback
app.post("/add", async (req, res) => {
  await Feedback.create(req.body);
  res.send("Feedback Added");
});

// GET feedback
app.get("/get", async (req, res) => {
  res.json(await Feedback.find());
});

app.listen(3001, () => console.log("Server running"));