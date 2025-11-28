# # train_yield_model.py
# import warnings
# warnings.filterwarnings("ignore")

# import pandas as pd
# import numpy as np
# from sklearn.model_selection import train_test_split
# from sklearn.preprocessing import OrdinalEncoder
# from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score
# from xgboost import XGBRegressor
# import joblib
# import os

# # =============================
# # CONFIGURATION
# # =============================
# DATA_PATH = "/mnt/data/317707f7-5ebf-4d76-8335-02769122a933.csv"

# ARTIFACT_DIR = "artifacts"
# os.makedirs(ARTIFACT_DIR, exist_ok=True)

# MODEL_PATH = f"{ARTIFACT_DIR}/yield_model.joblib"
# ENCODER_PATH = f"{ARTIFACT_DIR}/yield_encoder.joblib"
# META_PATH = f"{ARTIFACT_DIR}/yield_meta.joblib"

# # =============================
# # LOAD DATA
# # =============================
# df = pd.read_csv(DATA_PATH)

# # Clean missing basic fields
# df = df.dropna(subset=["Area", "Production"])
# df = df[(df["Area"] > 0)]

# # Compute Yield
# df["Yield"] = df["Production"] / df["Area"]

# # Select required columns
# needed_cols = ["State_Name", "District_Name", "Season", "Crop",
#                "Temperature", "Humidity", "Soil_Moisture", "Yield"]

# df = df.dropna(subset=needed_cols)

# # =============================
# # FEATURE SELECTION
# # =============================
# FEATURES = [
#     "State_Name", "District_Name", "Season", "Crop",
#     "Temperature", "Humidity", "Soil_Moisture"
# ]

# TARGET = "Yield"

# X = df[FEATURES].copy()
# y = df[TARGET].astype(float).copy()

# cat_cols = ["State_Name", "District_Name", "Season", "Crop"]
# num_cols = ["Temperature", "Humidity", "Soil_Moisture"]

# # =============================
# # ENCODING
# # =============================
# encoder = OrdinalEncoder(
#     handle_unknown="use_encoded_value",
#     unknown_value=-1
# )

# X_cat = encoder.fit_transform(X[cat_cols])
# X_cat = pd.DataFrame(X_cat, columns=cat_cols)

# X_num = X[num_cols].reset_index(drop=True)

# X_prepared = pd.concat([X_cat.reset_index(drop=True), X_num], axis=1)

# # =============================
# # TRAIN-TEST SPLIT
# # =============================
# X_train, X_test, y_train, y_test = train_test_split(
#     X_prepared, y, test_size=0.2, random_state=42
# )

# # =============================
# # TRAIN MODEL (XGBoost)
# # =============================
# model = XGBRegressor(
#     n_estimators=300,
#     learning_rate=0.05,
#     max_depth=8,
#     subsample=0.8,
#     colsample_bytree=0.8,
#     random_state=42
# )

# print("Training model…")
# model.fit(X_train, y_train)

# # =============================
# # EVALUATION
# # =============================
# y_pred = model.predict(X_test)
# rmse = mean_squared_error(y_test, y_pred, squared=False)
# mae = mean_absolute_error(y_test, y_pred)
# r2 = r2_score(y_test, y_pred)

# print(f"RMSE: {rmse:.4f}")
# print(f"MAE:  {mae:.4f}")
# print(f"R2:   {r2:.4f}")

# # =============================
# # SAVE ARTIFACTS (.joblib)
# # =============================
# joblib.dump(model, MODEL_PATH)
# joblib.dump(encoder, ENCODER_PATH)
# joblib.dump({
#     "features": FEATURES,
#     "cat_cols": cat_cols,
#     "num_cols": num_cols,
#     "rmse": rmse,
#     "mae": mae,
#     "r2": r2
# }, META_PATH)

# print(f"Saved model to: {MODEL_PATH}")
# print(f"Saved encoder to: {ENCODER_PATH}")
# print(f"Saved meta to: {META_PATH}")











import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OrdinalEncoder
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score
from xgboost import XGBRegressor
import joblib
import os

DATA_PATH = "Main-1 Crop_Prediction_dataset.csv"

ARTIFACT_DIR = "artifacts"
os.makedirs(ARTIFACT_DIR, exist_ok=True)

MODEL_PATH = "yield_model.joblib"
ENCODER_PATH = "yield_encoder.joblib"


df = pd.read_csv(DATA_PATH)

df = df.dropna(subset=["Area", "Production"])
df = df[df["Area"] > 0]

df["Yield"] = df["Production"] / df["Area"]

needed_cols = [
    "State_Name", "District_Name", "Season", "Crop",
    "Temperature", "Humidity", "Soil_Moisture", "Yield"
]
df = df.dropna(subset=needed_cols)

cat_cols = ["State_Name", "District_Name", "Season", "Crop"]
num_cols = ["Temperature", "Humidity", "Soil_Moisture"]

X = df[cat_cols + num_cols].copy()
y = df["Yield"].astype(float)


# use of encoder to convert categorical data into numerical data
encoder = OrdinalEncoder(
    handle_unknown="use_encoded_value",
    unknown_value=-1
)
X[cat_cols] = encoder.fit_transform(X[cat_cols])

# training and testing the data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)


model = XGBRegressor(
    n_estimators=300,
    learning_rate=0.05,
    max_depth=8,
    subsample=0.8,
    colsample_bytree=0.8,
    random_state=42
)

print("🔥 Training Yield Model...")
model.fit(X_train, y_train)


y_pred = model.predict(X_test)
rmse = mean_squared_error(y_test, y_pred, squared=False)
mae = mean_absolute_error(y_test, y_pred)
r2 = r2_score(y_test, y_pred)

print("\n======= MODEL METRICS =====")
print(f"RMSE: {rmse:.4f}")
print(f"MAE:  {mae:.4f}")
print(f"R2:   {r2:.4f}")
print("=====================\n")

# ==========================
# SAVE ARTIFACTS
# ==========================
joblib.dump(model, MODEL_PATH)
joblib.dump(encoder, ENCODER_PATH)

print(f"Model saved to: {MODEL_PATH}")
print(f"Encoder saved to: {ENCODER_PATH}")
