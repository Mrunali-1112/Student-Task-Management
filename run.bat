@echo off
REM Start the Student Task Manager with a local virtual environment.
REM Run this from the project root by double-clicking run.bat or from PowerShell.

cd /d "%~dp0"

REM Create a venv if needed
if not exist ".venv\Scripts\python.exe" (
    python -m venv .venv
)

REM Activate the venv
call ".venv\Scripts\activate.bat"

REM Upgrade pip and install backend dependencies
python -m pip install --upgrade pip
pip install -r backend\requirements.txt

REM Run the Flask server
python backend\app.py
