const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/appdb");


mongoose.connection.once("open", () => {
  console.log("✅ Connected to appdb");
});

app.post("/add", async (req, res) => {
    console.log("Data coming:", req.body);   // DEBUG
    await Item.create(req.body);
    res.send("Added");
});

const Item = mongoose.model("Item", {
    name: String,
    type: String,
    contact: String,
});

app.post("/add", async (req, res) => {
    await Item.create(req.body);
    res.send("Added");
});

app.get("/get", async (req, res) => {
    res.json(await Item.find());
});

app.listen(3001, () => console.log("server started"));