# from fastapi import FastAPI, HTTPException
# from pydantic import BaseModel, Field
# import numpy as np
# import joblib
# from typing import List, Tuple

# class PredictRequest(BaseModel):
#     N: float = Field(..., example=50.0)
#     P: float = Field(..., example=50.0)
#     K: float = Field(..., example=50.0)
#     temperature: float = Field(..., example=25.0)
#     humidity: float = Field(..., example=80.0)
#     ph: float = Field(..., example=6.5)
#     rainfall: float = Field(..., example=200.0)
#     top_k: int = Field(3, ge=1, le=10, description="Return top k crops")

# class Alternative(BaseModel):
#     crop: str
#     score: float

# class PredictResponse(BaseModel):
#     top_crop: Alternative
#     alternatives: List[Alternative]

# app = FastAPI(title="Crop Recommendation ML Server")

# # Load model and label encoder on startup
# MODEL_PATH = "crop_model.joblib"
# LE_PATH = "label_encoder.joblib"

# try:
#     model = joblib.load(MODEL_PATH)
#     le = joblib.load(LE_PATH)
# except Exception as e:
#     # keep variables as None if not available; endpoints will raise error
#     model = None
#     le = None
#     print("Warning: model or label encoder not loaded:", e)

# def get_top_k(features: np.ndarray, k: int = 3) -> List[Tuple[str, float]]:
#     # model.predict_proba expects 2D array
#     probs = model.predict_proba(features)[0]  # shape (n_classes,)
#     idx_sorted = np.argsort(probs)[::-1]
#     topk_idx = idx_sorted[:k]
#     results = [(le.classes_[i], float(probs[i])) for i in topk_idx]
#     return results

# @app.post("/predict", response_model=PredictResponse)
# def predict(req: PredictRequest):
#     if model is None or le is None:
#         raise HTTPException(status_code=503, detail="Model not loaded. Train model first.")
#     arr = np.array([[req.N, req.P, req.K, req.temperature, req.humidity, req.ph, req.rainfall]])
#     try:
#         topk = get_top_k(arr, k=req.top_k)
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Prediction error: {e}")
#     top_crop = {"crop": topk[0][0], "score": topk[0][1]}
#     alternatives = [{"crop": c, "score": s} for c, s in topk[1:]]
#     return {"top_crop": top_crop, "alternatives": alternatives}












# ++++++++++++++++++++++
# @app.route("/predict", methods=["POST"])
# def predict():
#     if model is None or le is None:
#         return jsonify({"error": "Model not loaded. Train model first."}), 503

#     try:
#         data = request.get_json()

#         # Extract fields (match your FastAPI model)
#         N = data["N"]
#         P = data["P"]
#         K = data["K"]
#         temperature = data["temperature"]
#         humidity = data["humidity"]
#         ph = data["ph"]
#         rainfall = data["rainfall"]
#         top_k = data.get("top_k", 3)

#         # Build numpy array for prediction
#         arr = np.array([[N, P, K, temperature, humidity, ph, rainfall]])

#         # Get predictions
#         topk = get_top_k(arr, k=top_k)

#     #     top_crop = {"crop": topk[0][0], "score": topk[0][1]}
#     #     alternatives = [{"crop": c, "score": s} for c, s in topk[1:]]

#     #     return jsonify({
#     #         "top_crop": top_crop,
#     #         "alternatives": alternatives
#     #     })

#     # except Exception as e:
#     #     return jsonify({"error": f"Prediction error: {str(e)}"}), 500
        
#         # Top crop has the highest probability
#         top_crop_name, top_crop_score = topk[0]

#         # Convert all scores into relative scores (second highest vs top)
#         relative_results = []
#         for (crop, score) in topk:
#             relative_score = score / top_crop_score
#             relative_results.append((crop, float(relative_score)))

#         # Reconstruct response
#         top_crop = {
#             "crop": relative_results[0][0],
#             "score": relative_results[0][1]
#         }

#         alternatives = [
#             {"crop": crop, "score": rel}
#             for (crop, rel) in relative_results[1:]
#         ]

#         return jsonify({
#             "top_crop": top_crop,
#             "alternatives": alternatives
#         })

#     except Exception as e:
#         return jsonify({"error": f"Prediction error: {str(e)}"}), 500
# +++++++++++++++++++














from flask import Flask, request, jsonify
import numpy as np
import joblib
import pandas as pd

app = Flask(__name__)

# loading model and encoder files
MODEL_PATH = "crop_model.joblib"
LE_PATH = "label_encoder.joblib"

try:
    model = joblib.load(MODEL_PATH)
    le = joblib.load(LE_PATH)
    print("Model and label encoder loaded successfully.")

except Exception as e:
    model = None
    le = None
    print("Warning: model or label encoder not loaded:", e)


def get_top_k(features: np.ndarray, k: int = 3):
    # Return top-k crop predictions and probabilities
    # returns the list of (crop, probability) tuples
    probs = model.predict_proba(features)[0]

    # sorting the highest probabilities first
    idx_sorted = np.argsort(probs)[::-1]    
    topk_idx = idx_sorted[:k]

    results = [(le.classes_[i], float(probs[i])) for i in topk_idx]
    return results



@app.route("/predict", methods=["POST"])
def predict():
    if model is None or le is None:
        return jsonify({"error": "Model not loaded. Train model first."}), 503

    try:
        data = request.get_json()
        
        # fetching and storing in array
        arr = np.array([[
            float(data["N"]),
            float(data["P"]),
            float(data["K"]),
            float(data["temperature"]),
            float(data["humidity"]),
            float(data["ph"]),
            float(data["rainfall"])
        ]])

        # here in frontend sending the default value 3
        top_k = data.get("top_k", 3)

        # Get raw predictions (top-k)
        topk = get_top_k(arr, k=top_k)

        # Extract top crop score
        top_crop_name, top_crop_score = topk[0]


        CONF_THRESHOLD = 0.35    
        if top_crop_score < CONF_THRESHOLD:
            return jsonify({
                "top_crop": {
                "crop": top_crop_name,
                "score": float(top_crop_score),
                "percentage": float(round(top_crop_score * 100, 2))
                },
                "alternatives": [],
                "message": "Low confidence"
            })


        # Build relative + percentage based scores
        relative_results = []
        for (crop, score) in topk:
            relative_score = score / top_crop_score
            percentage = relative_score * 100.0
            relative_results.append({
                "crop": crop,
                "score": float(relative_score),
                "percentage": float(round(percentage, 2))
            })

        top_crop = relative_results[0]
        alternatives = relative_results[1:]

        return jsonify({
            "top_crop": top_crop,
            "alternatives": alternatives
        })

    except Exception as e:
        return jsonify({"error": f"Prediction error: {str(e)}"}), 500

















# YIELD PREDICTION MODEL

YIELD_MODEL_PATH = "yield_model.joblib"
YIELD_ENCODER_PATH = "yield_encoder.joblib"

# Feature order for yield model
cat_cols = ["State_Name", "District_Name", "Season", "Crop"]
num_cols = ["Temperature", "Humidity", "Soil_Moisture"]

try:
    yield_model = joblib.load(YIELD_MODEL_PATH)
    yield_encoder = joblib.load(YIELD_ENCODER_PATH)
    print("Yield Prediction Model Loaded")
except Exception as e:
    yield_model = None
    yield_encoder = None
    print("Failed to load yield model:", e)





@app.route("/predict-yield", methods=["POST"])
def predict_yield():
    if yield_model is None or yield_encoder is None:
        return jsonify({"error": "Yield model not loaded"}), 503

    try:
        data = request.get_json()

        # categorical DataFrame
        df_cat = pd.DataFrame([[data[c] for c in cat_cols]], columns=cat_cols)
        # numerical DataFrame
        df_num = pd.DataFrame([[data[c] for c in num_cols]], columns=num_cols)

        df_cat_enc = pd.DataFrame(yield_encoder.transform(df_cat), columns=cat_cols)

        X = pd.concat([df_cat_enc, df_num], axis=1)

        prediction = float(yield_model.predict(X)[0])
        prediction = max(prediction, 0) 

        print("++++++++++++++++++++++++++++++")
        print("Predicted Yield:", prediction)
        print("++++++++++++++++++++++++++++++")

        return jsonify({
            "predicted_yield": round(prediction, 4),
            "unit": "tonnes_per_hectare"
        })

    except Exception as e:
        return jsonify({"error": f"Yield prediction failed: {str(e)}"}), 500

if __name__ == "__main__":
    print("🚀 ML Server running at port 5051")
    app.run(host="0.0.0.0", port=5051, debug=True)












# ++++++++++++++++++++++++++


# MODEL_PATH_FOR_PRE = "artifacts/yield_model.joblib"
# ENCODER_PATH_FOR_PRE = "artifacts/yield_encoder.joblib"

# # Load model & encoder
# try:
#     model2 = joblib.load(MODEL_PATH)
#     encoder2 = joblib.load(ENCODER_PATH_FOR_PRE)
#     print("Yield Model + Encoder Loaded Successfully.")
# except Exception as e:
#     model2 = None
#     encoder2 = None
#     print("Error loading model:", e)

# # FEATURE ORDER
# cat_cols = ["State_Name", "District_Name", "Season", "Crop"]
# num_cols = ["Temperature", "Humidity", "Soil_Moisture"]

# @app.route("/predict-yield", methods=["POST"])
# def predict_yield():
#     if model is None or encoder is None:
#         return jsonify({"error": "Model not loaded"}), 503

#     try:
#         data = request.get_json()

#         # Create DF for categorical columns
#         df_cat = pd.DataFrame([[data[c] for c in cat_cols]], columns=cat_cols)
#         df_num = pd.DataFrame([[data[c] for c in num_cols]], columns=num_cols)

#         # Encode categoricals
#         df_cat_enc = pd.DataFrame(encoder.transform(df_cat), columns=cat_cols)

#         # Final X input
#         X = pd.concat([df_cat_enc, df_num], axis=1)

#         # Predict yield
#         prediction = float(model.predict(X)[0])
#         if prediction < 0:
#             prediction = 0

#         return jsonify({
#             "predicted_yield": round(prediction, 4),
#             "unit": "tonnes_per_hectare"
#         })

#     except Exception as e:
#         return jsonify({"error": f"Prediction failed: {str(e)}"}), 500


# if __name__ == "__main__":
#     print("🚀 Flask Yield Prediction Server running on port 5052...")
#     app.run(host="0.0.0.0", port=5052, debug=True)







# +++++++++++++++++++++++++++++++++++++++