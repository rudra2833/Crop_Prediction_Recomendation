
import argparse
import pandas as pd
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.pipeline import Pipeline
from sklearn.metrics import classification_report, accuracy_score
import joblib


# checking for respective columns in dataset
def load_data(path):
    df = pd.read_csv(path)
    required = ['N','P','K','temperature','humidity','ph','rainfall','label']
    missing = [c for c in required if c not in df.columns]
    if missing:
        raise ValueError(f"Missing columns in dataset: {missing}")
    X = df[['N','P','K','temperature','humidity','ph','rainfall']].values
    y = df['label'].values
    return X, y



def build_and_train(X_train, y_train):

    # here label encoder is used to convert the categorical labels into numerical labels
    le = LabelEncoder()
    y_train_enc = le.fit_transform(y_train)

    # here we have created the pipe line in which first we are using the standarscaler the data is scaled and then it is 
    # used in randomforest classification

    # Doubt
    pipe = Pipeline([
        ('scaler', StandardScaler()),
        ('clf', RandomForestClassifier(random_state=42, n_jobs=-1))
    ])
    # param_grid = {
    #     'clf__n_estimators': [100, 200],
    #     'clf__max_depth': [None, 10, 20],
    #     'clf__min_samples_split': [2, 5]
    # }

    # n_estimators : number of trees
    # max_depth : max depth of each tree
    # min_samples_split : minimum samples to split a node
    # min_samples_leaf : minimum samples per leaf
    # max_features : number of features per tree

    param_grid = {
    'clf__n_estimators': [100, 300],
    'clf__max_depth': [None, 20, 50],
    'clf__min_samples_split': [2, 5],
    'clf__min_samples_leaf': [1, 2],
    'clf__max_features': ['auto', 'sqrt']
    }


    gs = GridSearchCV(pipe, param_grid, cv=5, n_jobs=-1, verbose=1)
    gs.fit(X_train, y_train_enc)
    return gs.best_estimator_, le, gs.best_params_


def evaluate(model, le, X_test, y_test):
    y_test_enc = le.transform(y_test)
    y_pred = model.predict(X_test)
    acc = accuracy_score(y_test_enc, y_pred)
    print(f"Test accuracy: {acc:.4f}\n")
    print('Classification report:')
    print(classification_report(y_test_enc, y_pred, target_names=le.classes_))

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument('--data', required=True, help='CSV dataset path')
    parser.add_argument('--out', default='crop_model.joblib', help='Output model file')
    parser.add_argument('--le-out', default='label_encoder.joblib', help='Output label encoder file')
    args = parser.parse_args()

    # load data from patha and also will check the columns
    X, y = load_data(args.data)

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    model, le, best_params = build_and_train(X_train, y_train)
    
    print("Best params:", best_params)
    evaluate(model, le, X_test, y_test)
    joblib.dump(model, args.out)
    joblib.dump(le, args.le_out)
    print(f"Saved model -> {args.out}")
    print(f"Saved label encoder -> {args.le_out}")
