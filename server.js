const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/minicrm")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const Lead = mongoose.model("Lead", {
    name: String,
    email: String,
    status: String
});

app.post("/leads", async (req, res) => {
    const lead = new Lead(req.body);
    await lead.save();
    res.json(lead);
});

app.get("/leads", async (req, res) => {
    const leads = await Lead.find();
    res.json(leads);
});

app.delete("/leads/:id", async (req, res) => {
    await Lead.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server running on port 5000"));