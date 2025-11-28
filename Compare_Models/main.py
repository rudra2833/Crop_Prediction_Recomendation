import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.metrics import accuracy_score, classification_report
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier
import matplotlib.pyplot as plt



# for reading the data
def load_data(path):
    df = pd.read_csv(path)
    features = ['N','P','K','temperature','humidity','ph','rainfall']
    X = df[features].values
    y = df['label'].values
    return X, y


# training using RF
def train_random_forest(X_train, y_train):
    clf = RandomForestClassifier(
        # use 200 dicision trees
        n_estimators=200,
        # tree grows fully
        max_depth=None,
        min_samples_split=2,
        random_state=42,
        n_jobs=-1
    )
    clf.fit(X_train, y_train)
    return clf




def train_xgboost(X_train, y_train):
    clf = XGBClassifier(
        # 300 trees
        n_estimators=300,
        max_depth=6,
        learning_rate=0.05,
        # 90% subsample
        subsample=0.9,
        # uses 90% features per tree
        colsample_bytree=0.9,
        eval_metric='mlogloss',
        n_jobs=-1,
        random_state=42
    )
    clf.fit(X_train, y_train)
    return clf



# FOR FINDING THE accuracies
def evaluate(model, X_test, y_test, model_name="Model"):
    y_pred = model.predict(X_test)
    acc = accuracy_score(y_test, y_pred)
    print(f"\n====== {model_name} ======")
    print(f"Accuracy: {acc:.4f}")
    # print(classification_report(y_test, y_pred))
    return acc


if __name__ == "__main__":
    DATASET_PATH = "Main-2_Crop_recommendation.csv"

    X, y = load_data(DATASET_PATH)

    #LABEL ENCODING (Encode Crop Labels)
    le = LabelEncoder()
    y_enc = le.fit_transform(y)

    X_train, X_test, y_train, y_test = train_test_split(
        X, y_enc, test_size=0.2, random_state=42, stratify=y_enc
    )

    # NORMALIZATION 0learn better
    scaler = StandardScaler()
    X_train = scaler.fit_transform(X_train)
    X_test = scaler.transform(X_test)

    # TRAIN BOTH MODELS
    rf = train_random_forest(X_train, y_train)
    xgb = train_xgboost(X_train, y_train)

    rf_acc = evaluate(rf, X_test, y_test, "Random Forest")
    xgb_acc = evaluate(xgb, X_test, y_test, "XGBoost")

    plt.figure(figsize=(6, 4))
    models = ["Random Forest", "XGBoost"]
    accuracies = [rf_acc, xgb_acc]

    plt.bar(models, accuracies)
    plt.ylabel("Accuracy")
    plt.title("Model Accuracy Comparison")
    plt.ylim(0, 1)
    plt.show()
