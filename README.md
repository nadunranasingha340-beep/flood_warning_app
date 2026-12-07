# Flood Prediction App - Daduru Oya Flood Prediction System

A full-stack flood prediction web application that forecasts river water levels and assesses flood risk using a trained machine learning model. The system consists of a React frontend, a Node.js/Express API backend, and a Flask ML microservice that serves predictions and SHAP-based explainability.

## Project Overview

The Daduru Oya Flood Prediction System predicts the next-day water level at river telemetry stations and classifies flood risk (LOW / MEDIUM / HIGH) against a configurable flood threshold. Predictions are explainable via SHAP feature contributions, and the frontend visualizes telemetry on a Leaflet map with charts.

### Live Run Order

1. Flask ML service (port 5001)
2. Node.js backend API (port 5002)
3. React frontend (port 5173)

## Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Frontend | React | 19.3.1 | UI framework |
| Build tool | Vite | 8.3.4 | Dev server & production build |
| Styling | Tailwind CSS | 4.3.3 | Utility-first CSS |
| Maps | Leaflet / react-leaflet | 1.9.4 / 5.0.0 | Interactive station map |
| Charts | recharts | 3.10.1 | Time-series & metric charts |
| Icons | lucide-react | 1.72.0 | Icon library |
| HTTP client | axios | 1.20.0 | API calls |
| Backend API | Node.js + Express | 5.3.0 | REST API, auth, DB |
| Database | better-sqlite3 | 13.0.3 | SQLite telemetry store |
| Auth | bcryptjs, jsonwebtoken | 3.0.3 / 9.0.3 | Password hashing, JWT |
| Email | nodemailer | 10.2.0 | Alerts/notifications |
| ML service | Flask | 3.1.3 | Prediction & explainability API |
| ML training | Python, Jupyter Notebook | - | Model training & EDA |
| ML model | XGBoost (via xgboost) | 3.4.1 | Trained flood prediction model |
| Data | pandas, numpy | 3.0.6 / 2.5.4 | Data manipulation |
| Scaling | scikit-learn | 1.8.0 | Feature scaling |
| Explainability | SHAP | 0.54.1 | Feature contribution explanations |
| Serialization | joblib | 1.6.0 | Model/scaler persistence |

## Project Structure

```
flood_app/
├── README.md                      # This file
├── .gitignore                     # Git ignore rules
├── backend/
│   ├── database_dump.sql          # SQL dump for station_telemetry (Daduru Oya stations)
│   ├── db.sql                     # Database schema
│   ├── database/                  # SQLite database files
│   ├── flask_server/              # Python Flask ML microservice (port 5001)
│   │   ├── app.py                 # Flask app: /predict, /explain, /explainability, /health
│   │   ├── requirements.txt       # Python dependencies
│   │   ├── models/                # Trained ML artifacts
│   │   │   ├── best_model.pkl
│   │   │   ├── scaler.pkl
│   │   │   ├── feature_list.pkl
│   │   │   └── model_metadata.json
│   │   └── venv/                  # Python virtual environment (ignored in git)
│   ├── node_server/               # Node.js + Express API (port 5002)
│   │   ├── server.js              # Entry point
│   │   ├── package.json           # Node dependencies
│   │   ├── config/, controllers/, routes/, middleware/, services/, utils/
│   │   ├── .env, .env.example     # Environment configuration
│   │   └── node_modules/          # Installed packages (ignored in git)
│   └── ...
├── frontend/                      # React + Vite frontend (port 5173)
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── eslint.config.js
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   ├── components/            # Reusable UI components
│   │   ├── pages/                 # Page components
│   │   └── services/              # API service layer (axios)
│   ├── dist/                      # Production build output (ignored in git)
│   └── node_modules/              # Installed packages (ignored in git)
├── ml_model/                      # Python ML training folder
│   ├── notebooks/
│   │   └── 01_train_models.ipynb  # Jupyter notebook: model training pipeline
│   ├── preprocessing_data/
│   │   ├── dataset.csv            # Raw dataset
│   │   ├── dataset_cleaned.csv    # Cleaned dataset
│   │   ├── dataset_preprocessing.ipynb   # Preprocessing notebook
│   │   ├── exploratory_data_analysis.ipynb  # EDA notebook
│   │   └── exploratory_data_outputs/
│   ├── data/
│   │   ├── dataset.csv            # Raw dataset
│   │   └── dataset.cleaned.csv    # Cleaned dataset
│   ├── models/                    # Trained model artifacts
│   │   ├── best_model.pkl         # Serialized XGBoost model
│   │   ├── scaler.pkl             # Fitted feature scaler
│   │   ├── feature_list.pkl       # Ordered feature list
│   │   └── model_metadata.json    # Training metadata, metrics, hyperparameters
│   └── results/
│       ├── metrics/               # Training evaluation metrics
│       ├── plots/                 # Training visualization plots
│       ├── predictions/           # Prediction outputs
│       └── shap/                  # SHAP explainability outputs
```

## ML Model - Training & Artifacts

The machine learning model was trained entirely in **Jupyter Notebooks** under `ml_model/`.

### Training Notebook

`ml_model/notebooks/01_train_models.ipynb` — the main training pipeline that:
- Loads and cleans the telemetry dataset
- Engineers features (cumulative rainfall, lags, rolling means, cyclical date encodings)
- Splits data temporally (TimeSeriesSplit, 5 folds)
- Trains and tunes candidate models (Random Forest and XGBoost)
- Selects the best model (XGBoost) and serializes it with joblib

### Preprocessing & EDA Notebooks

- `ml_model/preprocessing_data/dataset_preprocessing.ipynb` — data cleaning pipeline
- `ml_model/preprocessing_data/exploratory_data_analysis.ipynb` — exploratory data analysis

### Trained Model Artifacts

Stored in `ml_model/models/` (and mirrored in `backend/flask_server/models/` for the Flask service):

| File | Description |
|------|-------------|
| `best_model.pkl` | Serialized XGBoost model |
| `scaler.pkl` | Fitted feature scaler |
| `feature_list.pkl` | Ordered list of model input features |
| `model_metadata.json` | Training metadata, metrics, and hyperparameters |

### Model Performance (XGBoost)

| Metric | Value |
|--------|-------|
| Model | XGBoost |
| MAE | 0.0707 m |
| RMSE | 0.1411 m |
| R² | 0.9889 |
| MAPE | 2.56 % |
| Train rows | 5,832 |
| Test rows | 2,920 |
| Split date | 2024-01-01 |
| CV strategy | TimeSeriesSplit (5 splits) |

## Features Used

`rainfall_mm`, `soil_moisture`, `elevation`, `water_level_m`, `rain_cumulative_3d`, `rain_cumulative_7d`, `rain_cumulative_14d`, `rain_cumulative_30d`, `api`, `wl_lag1`, `wl_lag2`, `wl_lag3`, `wl_diff`, `wl_roll3`, `sm_lag1`, `sm_diff`, `sm_deficit`, `month_sin`, `month_cos`, `dayofyear`, `station_code`

Target: `target_wl_next` (next-day water level)

## Flask ML Service Endpoints

The Flask service runs on `http://localhost:5001`.

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check, returns model metadata |
| `/predict` | POST | Predicts next-day water level and flood risk |
| `/explain` | POST | Returns SHAP values and feature contributions |
| `/explainability` | GET | Returns model metrics, feature importances, tuning info |

### Example `/predict` Request

```json
{
  "rainfall_mm": 50,
  "soil_moisture": 0.45,
  "elevation": 10,
  "water_level_m": 3.5,
  "rain_cumulative_7d": 120,
  "flood_threshold_m": 4.5,
  "station_code": 1
  // ... other engineered features
}
```

### Example `/predict` Response

```json
{
  "predicted_water_level_m": 4.12,
  "risk_level": "MEDIUM",
  "threshold_m": 4.5,
  "model_used": "XGBoost"
}
```

## Setup & Installation

### Prerequisites

- Node.js (with npm)
- Python 3 (with pip)
- Jupyter (optional, to open/edit notebooks)

### 1) Clone the Repository

```bash
git clone <repository-url>
cd flood_app
```

### 2) Flask ML Service (run first)

```bash
cd backend/flask_server

# Create and activate virtual environment (Windows PowerShell)
python -m venv venv
& "venv\Scripts\Activate.ps1"

# Install dependencies
pip install -r requirements.txt

# Start the server
python app.py
```

Health check:
```powershell
Invoke-RestMethod http://localhost:5001/health
```

### 3) Node.js Backend API

```bash
cd backend/node_server

# Install dependencies
npm install

# Start in development mode
npm run dev

# Or start normally
npm start
```

The API runs on `http://localhost:5002`.

### 4) React Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The frontend runs on `http://localhost:5173`.

## Opening the Training Notebooks

To view or re-run the ML training in Jupyter:

```bash
cd ml_model

# Install jupyter if needed
pip install jupyter

# Launch Jupyter
jupyter notebook
```

Then open `notebooks/01_train_models.ipynb` (training), or the preprocessing/EDA notebooks under `preprocessing_data/`.

## Database

Telemetry data for the Daduru Oya stations (CHILAW, KURUNEGALA, NIKAWERATIYA, WARIYAPOLA) is seeded via `backend/database_dump.sql`. The schema lives in `backend/db.sql`.

## License

ISC