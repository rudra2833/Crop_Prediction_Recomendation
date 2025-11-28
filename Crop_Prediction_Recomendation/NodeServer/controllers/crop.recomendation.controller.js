// const axios = require("axios");

import axios from "axios";

// ML server URL from .env or default
const ML_SERVER_URL = process.env.ML_SERVER_URL || "http://localhost:5051/predict";


// const recommendCrops = async (req, res) => {
//   try {
//     const {
//       nitrogen,
//       phosphors,
//       potassium,
//       temperature,
//       humidity,
//       soil_ph,
//       rainfall
//     } = req.body;

//     const TOP_K_DEFAULT = 3;

//     // to  ML server format
//     const inputData = {
//       N: nitrogen,
//       P: phosphors,
//       K: potassium,
//       temperature,
//       humidity,
//       ph,
//       rainfall,
//       top_k: TOP_K_DEFAULT
//     };

//     const pythonResponse = await axios.post(ML_SERVER_URL, inputData);

//     return res.json(pythonResponse.data);

//   } catch (err) {
//     console.error("Error communicating with Python ML server:", err.message);

//     return res.status(500).json({
//       error: "Failed to get prediction from ML model.",
//       details: err.message,
//     });
//   }
// };



const recommendCrops = async (req, res) => {
  try {
    const {
      nitrogen,
      phosphors,
      potassium,
      temperature,
      humidity,
      soil_ph,
      rainfall
    } = req.body;

    const TOP_K_DEFAULT = 3;

    const inputData = {
      N: nitrogen,
      P: phosphors,
      K: potassium,
      temperature,
      humidity,
      ph: soil_ph,
      rainfall,
      top_k: TOP_K_DEFAULT
    };

    const pythonResponse = await axios.post(ML_SERVER_URL, inputData);
    console.log("Python Respose: ")
    console.log(pythonResponse.data)

    return res.json(pythonResponse.data);

  } catch (err) {
    return res.status(500).json({
      error: "Failed to get prediction from ML model.",
      details: err.message,
    });
  }
};




export { recommendCrops };