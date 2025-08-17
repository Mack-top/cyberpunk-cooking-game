@echo off
chcp 65001 >nul
echo ComfyUI Portable Launcher
echo ========================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Python not found. Please install Python 3.12 or higher.
    echo Download from: https://www.python.org/downloads/
    pause
    exit /b
)

REM Check if pip is available
pip --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: pip not found. Make sure Python was installed with "Add to PATH" option.
    pause
    exit /b
)

REM Check if dependencies are installed
echo Checking dependencies...
pip show torch >nul 2>&1
if %errorlevel% neq 0 (
    echo PyTorch not found, installing dependencies...
    pip install -r requirements.txt
    if %errorlevel% neq 0 (
        echo Failed to install dependencies. Please check your network connection.
        pause
        exit /b
    )
    
    echo.
    echo Detecting GPU type and installing appropriate PyTorch version...
    echo 1. NVIDIA GPU
    echo 2. CPU only
    echo.
    choice /c 12 /m "Select your GPU type"
    
    if errorlevel 2 (
        echo Installing CPU version of PyTorch...
        pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu
    ) else (
        echo Installing CUDA version of PyTorch...
        pip install torch torchvision torchaudio --extra-index-url https://download.pytorch.org/whl/cu128
    )
)

echo.
echo Detecting system configuration...
REM Check for NVIDIA GPU
python -c "import torch; exit(0) if torch.cuda.is_available() else exit(1)" >nul 2>&1
if %errorlevel% neq 0 (
    echo No NVIDIA GPU detected, will start in CPU mode...
    set USE_CPU=--cpu
) else (
    echo NVIDIA GPU detected
    set USE_CPU=
)

echo.
echo Starting ComfyUI...
echo Open your browser at http://127.0.0.1:8188
python main.py --listen 127.0.0.1 --port 8188 %USE_CPU%

pause