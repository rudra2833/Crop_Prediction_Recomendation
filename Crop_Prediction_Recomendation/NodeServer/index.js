// const express = require("express");
// const cors = require("cors");
// const recommendationRoutes = require("./routes/recomendation.routes.js");


import express from "express";
import cors from "cors";

import recommendationRoutes from "./routes/recomendation.routes.js";
import predictionRoutes from "./routes/prediction.routes.js";


import dotenv from "dotenv";
dotenv.config();



const app = express();
app.use(cors());
app.use(express.json());

// ROUTES
app.use("/croprecommendation", recommendationRoutes);
app.use("/crop-yeild", predictionRoutes);
// app.use("/cropprediction", predictionRoutes);

app.get("/", (req, res) => {
  res.send("Node API is running...");
});

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => console.log(`Node server running on port ${PORT}`));
