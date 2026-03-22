<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB">
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python">
</p>

# 🌾 AgriMind: AI-Powered Smart Agricultural Decision Support System

**AgriMind** is an intelligent, modern, and cross-platform agricultural software system designed to help modern farmers and agriculturists make data-driven decisions. By combining real-time environmental data with powerful AI predictive models, AgriMind optimizes crop yields, detects plant diseases from imagery, predicts pest risks, and delivers actionable, real-time protection recommendations to farmers. 

## ✨ Key Features

- 🦠 **Crop Disease Detection:** Upload images of affected crops, and our Computer Vision (TensorFlow) models will instantly analyze and identify the disease, and recommend safe treatments.
- 📈 **Yield Prediction Engine:** Input metrics like rainfall, temperature, soil type, and crop name to receive an AI-driven prediction of your harvest yield using XGBoost/Scikit-Learn.
- 🐛 **Pest Risk Analysis:** Leverages historical trends, humidity, and temperature combinations to alert farmers of regional pest infestations before they happen.
- 💡 **Smart Actionable Recommendations:** Consolidates multi-source information to generate holistic recommendations and protective plans.
- 🔔 **Real-Time Push Alerts:** Utilizes Socket.io to push emergency weather conditions, warnings, or immediate action-items straight to the dashboard.
- 🎨 **Beautiful & Modern UI:** A fully responsive web interface crafted with React, Tailwind CSS, and Framer Motion for incredibly smooth and satisfying user experiences.

## 🏗️ Architecture & Tech Stack

AgriMind is divided into three closely-integrated microservices:

1. **Frontend (`/frontend`)**
   - React.js 18
   - Tailwind CSS for atomic, polished styling
   - Framer Motion for micro-animations and route transitions
   - Axios & Socket.io-client
2. **Backend API (`/backend`)**
   - Node.js & Express.js
   - MongoDB (via Mongoose) to safely store agricultural data, models, and inputs
   - Socket.io for fully duplex real-time alerts
   - Multer for robust image handling
3. **AI Models Service (`/ai-models`)**
   - Python 3
   - FastAPI & Uvicorn for blazing fast REST endpoints
   - TensorFlow, Pandas, NumPy, Scikit-Learn, XGBoost

## 🚀 Getting Started

To run the full stack locally, you need three terminal windows to initialize each service. 

### 1. Python AI Service (Terminal 1)
```bash
cd ai-models
python -m venv venv
# Windows: venv\Scripts\activate
# Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
python main.py
```
*API will run at `http://localhost:8000`*

### 2. Node.js Backend (Terminal 2)
Ensure you have a MongoDB instance running locally, or configure `MONGODB_URI` inside `backend/.env`.
```bash
cd backend
npm install
npm run dev
```
*Server will run at `http://localhost:5000`*

### 3. React Frontend (Terminal 3)
```bash
cd frontend
npm install
npm start
```
*Dashboard will run at `http://localhost:3000`*

## 🧪 Try it out
- Open your browser and navigate to `http://localhost:3000`.
- The dashboard immediately establishes a WebSocket connection and will simulate a real-time weather event within a minute.
- Head to **Disease Detection** to drag-and-drop crop photography for AI analysis.
- Input regional climate data into the **Yield Prediction** and **Pest Analysis** widgets!

## 📜 License
This project is open-source and available under the terms of the [MIT License](LICENSE).
