import axios from "axios";

// ML server URL from .env or default
const ML_YIELD_URL =
  process.env.ML_YIELD_URL || "http://localhost:5051/predict-yield";

const predictYield = async (req, res) => {
  try {
    const {
      State_Name,
      District_Name,
      Season,
      Crop,
      Temperature,
      Humidity,
      Soil_Moisture
    } = req.body;

    // Prepare input in ML server expected format
    const inputData = {
      State_Name,
      District_Name,
      Season,
      Crop,
      Temperature,
      Humidity,
      Soil_Moisture
    };

    console.log("Inputdata: ",inputData)

    // Send request to Python ML server
    const pythonResponse = await axios.post(ML_YIELD_URL, inputData);

    console.log("📡 Yield Model Response:");
    console.log(pythonResponse.data);

    return res.json(pythonResponse.data);

  } catch (err) {
    console.error("Error communicating with Python Yield Model:", err.message);

    return res.status(500).json({
      error: "Failed to get yield prediction from ML model.",
      details: err.message,
    });
  }
};

export { predictYield };
