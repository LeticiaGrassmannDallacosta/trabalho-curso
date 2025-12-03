# treina_modelo.py - treina o modelo XGBoost usando o dataset da UCI (ucimlrepo)
from ucimlrepo import fetch_ucirepo
import pandas as pd
from sklearn.model_selection import train_test_split
import xgboost as xgb
from sklearn.metrics import accuracy_score, roc_auc_score
import joblib
import os

heart_disease = fetch_ucirepo(id=45)
dados = heart_disease.data.features.copy()
dados['doenca'] = 1 * (heart_disease.data.targets > 0)

X = dados.drop(columns='doenca')
y = dados['doenca']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

modelo = xgb.XGBClassifier(objective='binary:logistic', eval_metric='logloss', use_label_encoder=False)
modelo.fit(X_train, y_train)

preds = modelo.predict(X_test)
acuracia = accuracy_score(y_test, preds)
try:
    y_prob = modelo.predict_proba(X_test)[:,1]
    auc = roc_auc_score(y_test, y_prob)
except Exception:
    auc = float('nan')

os.makedirs('models', exist_ok=True)
joblib.dump(modelo, 'models/modelo_xgboost.pkl')
medianas = X.median()
joblib.dump(medianas, 'models/medianas.pkl')

print(f'A acurácia do modelo é de {acuracia:.2%} | AUC = {auc}')
