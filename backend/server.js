const express = require("express");
const cors = require("cors");
const providers = require("./providers.json");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
    res.send("GetMyServ is running");
});

app.get("/api/providers", (req, res) => {
    res.json(providers);
});

app.listen(5000, () => {
    console.log("GetMyServ is running on port 5000");
});