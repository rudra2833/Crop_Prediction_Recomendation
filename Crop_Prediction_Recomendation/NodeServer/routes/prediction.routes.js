// const express = require("express");
// const router = express.Router();

import express from "express";
import { predictYield } from "../controllers/crop.predic.controller.js";

const router = express.Router();

router.post("/predict-yield", predictYield);

export default router;