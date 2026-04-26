const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// DB connect
mongoose.connect("mongodb://127.0.0.1:27017/appdb");

mongoose.connection.once("open", () => {
  console.log("DB Connected");
});

// Schema (Contact)
const Contact = mongoose.model("Contact", {
  name: String,
  phone: String,
  email: String
});

// ADD contact
app.post("/add", async (req, res) => {
  await Contact.create(req.body);
  res.send("Contact Added");
});

// GET contacts
app.get("/get", async (req, res) => {
  res.json(await Contact.find());
});

app.listen(3001, () => console.log("Server running"));