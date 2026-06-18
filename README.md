# RoadHero - Enterprise Roadside Rescue Command Center

Welcome to the **RoadHero** Enterprise Command Center. This workspace is structured cleanly as a decoupled application with a Python FastAPI backend and a React TypeScript frontend.

## Directory Structure

```
RoadHero/
├── backend/            # Python FastAPI service (telemetry, APIs, DB, auth)
│   ├── app/            # Application modules (routers, services, models, schemas)
│   ├── requirements.txt # Python package dependencies
│   └── .env            # Environment configuration
├── frontend/           # React, TypeScript, and Tailwind CSS Frontend (Vite)
│   ├── src/            # UI components, layout templates, state stores
│   ├── public/         # Public static assets
│   ├── package.json    # Frontend script commands and dependencies
│   └── index.html      # Entry document
├── start.bat           # Utility command to run backend and frontend simultaneously
└── README.md           # Project guide
```

---

## 🚀 Getting Started

### Automated Setup (Recommended)

To set up the entire application (Python virtual environment, backend dependencies, `.env` config file, and frontend Node dependencies) automatically:

- **On Windows**:
  Double-click or run:
  ```powershell
  ./setup.bat
  ```
- **On macOS / Linux**:
  Run:
  ```bash
  chmod +x setup.sh
  ./setup.sh
  ```

Alternatively, you can just run **`./start.bat`** (on Windows) which will check for missing dependencies and prompt you to run the setup script automatically!

---

### Running the App

#### Start Both Servers Simultaneously (Windows)
```powershell
./start.bat
```
This script starts both the FastAPI backend and the React frontend development servers in separate terminal windows.

#### Manual Startup
If you prefer to start them manually or are on macOS/Linux:

##### 1. Backend Service (FastAPI)
The backend runs on Python 3.10+ and defaults to SQLite for easy local execution.
```bash
# Activate virtual environment
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Start backend
cd backend
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```
- **Interactive docs (Swagger UI)**: [http://127.0.0.1:8000/api/v1/docs](http://127.0.0.1:8000/api/v1/docs)

##### 2. Frontend Application (React & Vite)
```bash
cd frontend
npm run dev
```
- **Local Application Link**: [http://localhost:5173](http://localhost:5173)

---

### 2. Frontend Application (React & Vite)

The frontend is built using React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Recharts, Zustand state management, and Leaflet Maps.

#### Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

#### Run Development Server
```bash
npm run dev
```
- **Local Application Link**: [http://localhost:5173](http://localhost:5173)

---

## 🛠️ Restructuring Overview
- **React Frontend**: Isolated entirely within the `frontend/` subdirectory.
- **Python Backend**: Isolated entirely within the `backend/` subdirectory.
- **Root Cleanup**: All duplicate config files (`pyproject.toml`, etc.) and temporary folders (`node_modules`, `dist`) at the workspace root have been removed.
