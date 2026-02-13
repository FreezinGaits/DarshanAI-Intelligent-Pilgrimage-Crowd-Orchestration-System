# ⚠ Project Flaws & Issues Report

This document outlines the current technical limitations, security vulnerabilities, and architectural flaws identified in the **Temple Crowd Management System**.

---

## 🚨 Critical Security Vulnerabilities

### 1. Exposed API Keys (High Severity)
-   **File**: `chatbot/index.html` (Line 369)
-   **Issue**: The **Groq API Key** (`gsk_SIN2...`) is hardcoded directly in the client-side HTML/JavaScript.
-   **Risk**: Any user can view the source code, steal the key, and use your quota, potentially leading to massive bills or service denial.
-   **Fix Required**: Move the API call to a backend proxy/server-side endpoint. Never expose secrets in frontend code.

### 2. CORS Configuration (Medium Severity)
-   **File**: `temple-management/server.js`
-   **Issue**: `app.use(cors())` is used without options, allowing **any** origin (`*`) to access the backend.
-   **Risk**: Malicious websites could make authorized requests to your API if you implement authentication later.
-   **Fix Required**: Restrict CORS to specific trusted domains (e.g., `http://localhost:5173`).

---

## 🏗️ Architectural & Logic Flaws

### 3. Frontend is Mocked (Not Connected to Backend)
-   **File**: `Temple_Frontend/src/services/apiService.js`
-   **Issue**: The frontend is currently running entirely on **static mock data** (`mockTemples`, `mockRealtimeData`). It simulates network delays with `setTimeout` but does **not** make real HTTP requests to the Node.js backend (`localhost:3000`).
-   **Impact**: The dashboard shows fake data. Real-time updates from the backend or AI model are not visible in the UI.

### 4. Database Connection Conflict
-   **Files**: `temple-management/config/database.js` vs `temple-management/models/Temple.js`
-   **Issue**: The system establishes a raw `MongoClient` connection in `database.js`, but defines schemas using `Mongoose` in `models/`.
-   **Impact**: Mongoose models cannot be used because `mongoose.connect()` is never called. The backend routes bypass the models and use raw driver calls (`database.getCollection()`), rendering the Mongoose schemas (and their validations) useless code.

### 5. Chatbot Isolation
-   **Issue**: The chatbot exists as a standalone static HTML file (`chatbot/index.html`) outside the React application.
-   **Impact**: It shares no state with the main dashboard. Users have to visit a separate raw file URL to use it, rather than it being an integrated widget.

---

## ⚠️ Scalability & Maintainability Issues

### 6. Hardcoded AI Data
-   **File**: `ai-model/model.py`
-   **Issue**: Temple names, capacities, and festival dates (only for 2025) are hardcoded in Python dictionaries.
-   **Impact**: Adding a new temple or updating festival dates requires changing source code rather than updating a database.

### 7. AI Model Fallback
-   **File**: `ai-model/model.py`
-   **Issue**: If the `.pkl` model file is missing, the system falls back to a very rudimentary `if/else` logic based solely on weekends.
-   **Impact**: Predictions will be highly inaccurate without the trained model file.

### 8. Hardcoded Configurations
-   **Frontend**: No `.env` usage detected for API Base URLs.
-   **Start Scripts**: `start_all.bat` assumes specific Windows paths and that MongoDB is already running as a service. It does not check for prerequisites robustly.

---

## 📝 Code Quality & Nitpicks
-   **Typos**: `Temple_Frontend/package.json` names the project "temple-frotend".
-   **Error Handling**: The frontend `apiService` blindly returns data; there is no retry logic or robust error handling for network failures (simulated or real).
