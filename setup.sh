#!/bin/bash

echo "===================================================="
echo "            RoadHero Setup Automation"
echo "===================================================="
echo

# 1. Verify Python is installed
echo "[1/4] Checking Python installation..."
if ! command -v python3 &> /dev/null; then
    echo "[ERROR] Python 3 is not installed or not in your PATH."
    echo "Please install Python 3.10+ and try again."
    exit 1
fi
PY_VER=$(python3 --version | cut -d' ' -f2)
echo "Python $PY_VER found."
echo

# 2. Setup Python Virtual Environment
echo "[2/4] Setting up Python virtual environment..."
if [ ! -d ".venv" ]; then
    echo "Creating virtual environment at .venv..."
    python3 -m venv .venv
    if [ $? -ne 0 ]; then
        echo "[ERROR] Failed to create virtual environment."
        exit 1
    fi
else
    echo "Virtual environment already exists at .venv."
fi

# Ensure pip is installed in the virtual environment
if [ ! -f ".venv/bin/pip" ]; then
    echo "[INFO] pip is missing in the virtual environment. Bootstrapping pip..."
    .venv/bin/python -m ensurepip
    if [ $? -ne 0 ]; then
        echo "[ERROR] Failed to bootstrap pip inside virtual environment."
        exit 1
    fi
fi

echo "Activating virtual environment and installing backend requirements..."
source .venv/bin/activate
if [ $? -ne 0 ]; then
    echo "[ERROR] Failed to activate virtual environment."
    exit 1
fi

echo "Upgrading pip..."
python3 -m pip install --upgrade pip

echo "Installing dependencies from backend/requirements.txt..."
pip install -r backend/requirements.txt
if [ $? -ne 0 ]; then
    echo "[ERROR] Failed to install backend dependencies."
    exit 1
fi
echo "Backend setup complete."
echo

# 3. Setup Environment Variables
echo "[3/4] Checking backend configuration..."
if [ ! -f "backend/.env" ]; then
    echo "Creating backend/.env from backend/.env.example..."
    cp backend/.env.example backend/.env
    if [ $? -ne 0 ]; then
        echo "[WARNING] Failed to copy .env file. Please copy it manually."
    else
        echo "Created backend/.env file with SQLite database configured by default."
    fi
else
    echo "backend/.env file already exists."
fi
echo

# 4. Setup Frontend Dependencies
echo "[4/4] Checking Node.js and installing frontend dependencies..."
if ! command -v node &> /dev/null || ! command -v npm &> /dev/null; then
    echo "[WARNING] Node.js or NPM is not installed or not in your PATH."
    echo "Frontend dependencies could not be installed. Please install Node.js and run 'npm install' inside the 'frontend' directory."
    echo
    echo "===================================================="
    echo "Backend Setup Succeeded (Frontend requires Node.js)"
    echo "===================================================="
    echo "Please install Node.js, run 'npm install' in frontend directory,"
    echo "and then you can start the application."
    exit 0
fi

echo "Installing frontend packages..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "[ERROR] Failed to install frontend dependencies."
    cd ..
    exit 1
fi
cd ..
echo "Frontend setup complete."
echo

echo "===================================================="
echo "Setup Completed Successfully!"
echo "===================================================="
echo "You can now run the application:"
echo "  Backend: source .venv/bin/activate && cd backend && python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000"
echo "  Frontend: cd frontend && npm run dev"
echo
exit 0
