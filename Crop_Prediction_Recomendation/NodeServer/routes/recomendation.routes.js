// const express = require("express");
// const router = express.Router();

import express from "express";
import { recommendCrops } from "../controllers/crop.recomendation.controller.js";

const router = express.Router();

router.post("/predict", recommendCrops);

export default router;