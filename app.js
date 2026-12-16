const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req,res) => {
    res.send("Welcome!");
});

app.post("/submit", (req, res) => {
    const { name } = req.body;

    console.log("Received:", name);

    res.status(200).json({
        success: true,
        message: `Hello ${name}, request successful!`
    });
});

app.listen(5000, "0.0.0.0", () => {
    console.log("Server running on port 5000");
});