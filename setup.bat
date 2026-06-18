@echo off
setlocal enabledelayedexpansion

echo ====================================================
echo             RoadHero Setup Automation
echo ====================================================
echo.

:: 1. Verify Python is installed
echo [1/4] Checking Python installation...
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python is not installed or not in your PATH.
    echo Please install Python 3.10+ and try again.
    goto :error
)
for /f "tokens=2" %%i in ('python --version 2^>^&1') do set PY_VER=%%i
echo Python !PY_VER! found.
echo.

:: 2. Setup Python Virtual Environment
echo [2/4] Setting up Python virtual environment...
if not exist ".venv" (
    echo Creating virtual environment at .venv...
    python -m venv .venv
    if !errorlevel! neq 0 (
        echo [ERROR] Failed to create virtual environment.
        goto :error
    )
) else (
    echo Virtual environment already exists at .venv.
)

:: Ensure pip is installed in the virtual environment
if not exist ".venv\Scripts\pip.exe" (
    echo [INFO] pip is missing in the virtual environment. Bootstrapping pip...
    .venv\Scripts\python.exe -m ensurepip
    if !errorlevel! neq 0 (
        echo [ERROR] Failed to bootstrap pip inside virtual environment.
        goto :error
    )
)

echo Activating virtual environment and installing backend requirements...
call .venv\Scripts\activate.bat
if !errorlevel! neq 0 (
    echo [ERROR] Failed to activate virtual environment.
    goto :error
)

echo Upgrading pip...
python -m pip install --upgrade pip

echo Installing dependencies from backend\requirements.txt...
pip install -r backend\requirements.txt
if !errorlevel! neq 0 (
    echo [ERROR] Failed to install backend dependencies.
    goto :error
)
echo Backend setup complete.
echo.

:: 3. Setup Environment Variables
echo [3/4] Checking backend configuration...
if not exist "backend\.env" (
    echo Creating backend\.env from backend\.env.example...
    copy "backend\.env.example" "backend\.env" >nul
    if !errorlevel! neq 0 (
        echo [WARNING] Failed to copy .env file. Please copy it manually.
    ) else (
        echo Created backend\.env file with SQLite database configured by default.
    )
) else (
    echo backend\.env file already exists.
)
echo.

:: 4. Setup Frontend Dependencies
echo [4/4] Checking Node.js and installing frontend dependencies...
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo [WARNING] Node.js is not installed or not in your PATH.
    echo Frontend dependencies could not be installed. Please install Node.js and run 'npm install' inside the 'frontend' directory.
    goto :success_partial
)

echo Installing frontend packages...
cd frontend
call npm install
if !errorlevel! neq 0 (
    echo [ERROR] Failed to install frontend dependencies.
    cd ..
    goto :error
)
cd ..
echo Frontend setup complete.
echo.

:success
echo ====================================================
echo Setup Completed Successfully!
echo ====================================================
echo You can now run the application using:
echo    ./start.bat
echo.
pause
exit /b 0

:success_partial
echo ====================================================
echo Backend Setup Succeeded (Frontend requires Node.js)
echo ====================================================
echo Please install Node.js, run 'npm install' in frontend directory,
echo and then you can start the application using:
echo    ./start.bat
echo.
pause
exit /b 0

:error
echo ====================================================
echo Setup Failed!
echo ====================================================
echo Please check the error messages above.
pause
exit /b 1
