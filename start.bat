@echo off
setlocal enabledelayedexpansion

echo ====================================================
echo             RoadHero Command Center
echo ====================================================
echo.

:: Check if setup has been run (look for .venv, backend/.env, and frontend/node_modules)
set SETUP_REQUIRED=0

if not exist ".venv" (
    echo [INFO] Python virtual environment (.venv) is missing.
    set SETUP_REQUIRED=1
)
if not exist "backend\.env" (
    echo [INFO] Backend configuration (.env) is missing.
    set SETUP_REQUIRED=1
)
if not exist "frontend\node_modules" (
    echo [INFO] Frontend node_modules is missing.
    set SETUP_REQUIRED=1
)

if !SETUP_REQUIRED! equ 1 (
    echo.
    echo It looks like the application is not fully set up.
    set /p RUN_SETUP="Would you like to run setup.bat now? (Y/N): "
    if /i "!RUN_SETUP!"=="Y" (
        echo Running setup.bat...
        call setup.bat
        :: If setup failed, do not proceed
        if !errorlevel! neq 0 (
            echo Setup failed. Cannot start the application.
            pause
            exit /b 1
        )
    ) else (
        echo Skipping setup. Attempting to start the application anyway...
    )
)

echo Starting RoadHero Command Center...
echo.

:: Start Backend in a new window
echo Starting FastAPI Backend...
start "RoadHero Backend" cmd /k "cd backend && ..\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000"

:: Start Frontend in a new window
echo Starting React Frontend...
start "RoadHero Frontend" cmd /k "cd frontend && npm.cmd run dev"

echo Both services launched successfully!
echo.
pause
