const express = require("express");
const cors = require("cors");
require("dotenv").config();

const strategistAgent = require("./agents/strategist");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("CaptainVerse AI Backend Running");
});

app.post("/strategy", async (req, res) => {
  try {
    const response = await strategistAgent(req.body);

    res.json({
      success: true,
      response,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});