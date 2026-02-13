# 🕉️ Temple Crowd Management System

## 🚀 Project Overview
The **Temple Crowd Management System** is a comprehensive full-stack solution designed to monitor, predict, and manage pilgrim crowds at major temples in Gujarat (Somnath, Dwarka, Ambaji, and Pavagadh). 

The system leverages **Artificial Intelligence (Random Forest)** to predict daily footfall based on historical data, festivals, and weekends. It provides a **Real-time Dashboard** for administrators to monitor occupancy, a **Chatbot** for devotee assistance, and **Automated Workflows** for data processing.

## ✨ Key Features
*   **AI Crowd Prediction**: Predicts visitor numbers using Machine Learning (Random Forest Regressor) considering festivals, weekends, and weather.
*   **Real-time Monitoring**: Tracks current occupancy against temple capacity to identify overcrowding risks.
*   **Risk Assessment**: Classifies crowd levels into **Normal (🟢)**, **Moderate (🟡)**, and **High (🔴)** risk, triggering automated recommendations (e.g., "Deploy extra staff").
*   **Interactive Chatbot**: An AI-powered assistant (using Groq/Llama 3) to answer pilgrim queries about safety, queues, and temple timings.
*   **Management Dashboard**: React-based UI for temple administrators to view analytics and manage staff resources.
*   **Automation**: n8n workflows for background tasks like headcounting and daily data aggregation.

---

## 🛠️ Technology Stack

| Component | Technology | Description |
|-----------|------------|-------------|
| **Frontend** | React, Vite, Tailwind CSS | Responsive dashboard for visualization. |
| **Backend** | Node.js, Express.js | REST API handling data persistence and business logic. |
| **Database** | MongoDB, Mongoose | Stores temple data, staff info, and historical logs. |
| **AI Engine** | Python, FastAPI, Scikit-Learn | Serving the Random Forest model for predictions. |
| **Chatbot** | HTML/JS, Groq API | Standalone AI interface for user interaction. |
| **Automation** | n8n | Workflow automation for data pipelines. |

---

## 📂 Project Structure & File Purpose

Below is a detailed breakdown of the project files and directories:

### 📦 Root Directory (`/`)
*   **`README.md`**: This documentation file.
*   **`main.py`**: A simple entry point script (basic "Hello" check).
*   **`start_all.bat`**: **CRITICAL**. Windows batch script to launch MongoDB check, AI Server, and Backend Server simultaneously.
*   **`start_all.sh`**: Unix/Linux shell script equivalent of `start_all.bat`.
*   **`test_api.py`**: Python script to test the connectivity of the AI API.
*   **`test_headcount_webhook.ps1`**: PowerShell script to simulate a webhook event for the n8n headcount workflow.

### 🧠 AI Engine (`/ai-model`)
*   **`main.py`**: The **FastAPI Server** entry point (Port 8001). Defines endpoints like `/predict` and `/health`.
*   **`model.py`**: Core ML logic. Loads the saved `.pkl` model, handles feature engineering (encoding dates/temples), and executes predictions. Contains fallback logic if the model file is missing.
*   **`requirements.txt`**: Python dependencies list (FastAPI, scikit-learn, pandas, uvicorn).
*   **`models/`**: Directory storing trained serialized models (legacy or current `.pkl` files).
*   **`__pycache__/`**: Compiled Python bytecode files.

### 🔙 Backend API (`/temple-management`)
*   **`server.js`**: Main **Express Server** entry point (Port 3000). Connects to MongoDB and aggregates routes.
*   **`package.json`**: Node.js dependencies and scripts (e.g., `npm run dev`).
*   **`models/`**: Mongoose schemas defining data structure.
    *   **`Temple.js`**: Defines temple attributes (capacity, location, opening hours).
    *   **`Prediction.js`**: Schema for storing AI prediction results.
    *   **`RealtimeData.js`**: Schema for live sensor/camera feed data.
*   **`routes/`**: API Route handlers.
    *   **`admin.js`**: Admin-specific endpoints.
    *   **`alerts.js`**: Logic for triggering alerts based on high risk.
    *   **`predictions.js`**: Routes to fetch/generate predictions (integrates with AI service).
    *   **`realtime.js`**: Ingestion endpoints for live data.
    *   **`staff.js`**: Staff management endpoints.
    *   **`temples.js`**: CRUD operations for temple profiles.
*   **`scripts/`**: Database initialization scripts.
    *   **`initDatabase.js`**: Seeds initial temple data.
    *   **`initStaff.js`**: Creates default staff accounts.
    *   **`insertSampleData.js`**: Populates dummy data for testing.

### 🎨 Frontend (`/Temple_Frontend`)
*   **`vite.config.js`**: Configuration for the Vite build tool.
*   **`package.json`**: Frontend dependencies (React, Recharts, Tailwind).
*   **`index.html`**: Root HTML file for the React app.
*   **`src/`**: Source code.
    *   **`App.jsx`**: Main application component.
    *   **`main.jsx`**: React entry point.
    *   **`components/`**: Reusable UI components (Charts, Cards, Navbars).
    *   **`pages/`**: Full views (Dashboard, Login, Settings).

### 🤖 Chatbot (`/chatbot`)
*   **`index.html`**: A tailored, standalone chat interface. Connects to the **Groq API** to provide intelligent responses about crowd safety, using a system prompt specialized for Gujarat pilgrimages.

### ⚙️ Automation (`/n8n-workflows`)
*   **`daily-prediction-workflow.json`**: Exported n8n workflow to trigger daily AI predictions automatically.
*   **`headcount.json`**: Workflow to process incoming headcount data (e.g., from cameras) and update the database.

### 📊 Data (`/data`)
*   Contains static datasets or CSVs used for training the AI model or initial seeding.

---

## 🚀 Setup & Installation

### Prerequisites
1.  **Node.js** (v16+)
2.  **Python** (3.9+)
3.  **MongoDB** (Must be running locally on port 27017)

### Quick Start (Windows)
1.  Ensure **MongoDB** is running.
2.  Run the automated startup script:
    ```cmd
    start_all.bat
    ```
    *This will install dependencies (if needed) and launch the AI Server (Port 8001) and Backend API (Port 3000).*

3.  **Start the Frontend**:
    The bat script currently starts the backend and AI. To see the dashboard:
    ```cmd
    cd Temple_Frontend
    npm install
    npm run dev
    ```
    Access the dashboard at the URL provided by Vite (usually `http://localhost:5173`).

4.  **Access the Chatbot**:
    Simply open `chatbot/index.html` in any web browser.

---

## 📡 API Endpoints

### AI Service (Port 8001)
*   **POST** `/predict`: Get crowd prediction.
    *   *Body*: `{ "temple_name": "Somnath Temple", "date": "2025-03-08" }`
*   **GET** `/health`: Check model status.

### Backend Service (Port 3000)
*   **GET** `/api/temples`: List all temples.
*   **GET** `/api/predictions/today`: Get today's analytics.
*   **POST** `/api/realtime/update`: Receive sensor data.

---

## 🛡️ Risk Levels
The system automatically categorizes crowd levels:
*   **🟢 Normal**: Occupancy < 60% (Standard Operations)
*   **🟡 Moderate**: Occupancy 60-80% (Msg: "Deploy additional staff")
*   **🔴 High**: Occupancy > 80% (Msg: "Activate emergency protocols")
