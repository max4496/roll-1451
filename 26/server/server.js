const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// connect DB
mongoose.connect("mongodb://127.0.0.1:27017/appdb");

mongoose.connection.once("open", () => {
  console.log("Connected to DB");
});

// schema
const Note = mongoose.model("Note", {
  subject: String,
  title: String,
  link: String
});

// ADD
app.post("/add", async (req, res) => {
  await Note.create(req.body);
  res.send("Added");
});

// GET
app.get("/get", async (req, res) => {
  res.json(await Note.find());
});

app.listen(3001, () => console.log("Server started"));