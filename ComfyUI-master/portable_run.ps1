# ComfyUI Portable Launcher
Write-Host "ComfyUI Portable Launcher" -ForegroundColor Green
Write-Host "========================" -ForegroundColor Green
Write-Host ""

# Check if Python is installed
try {
    $pythonVersion = & python --version 2>&1
    if ($LASTEXITCODE -ne 0) {
        throw "Python not found"
    }
    Write-Host "Found Python: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "Error: Python not found. Please install Python 3.12 or higher." -ForegroundColor Red
    Write-Host "Download from: https://www.python.org/downloads/" -ForegroundColor Yellow
    pause
    exit 1
}

# Check if pip is available
try {
    $pipVersion = & pip --version 2>&1
    if ($LASTEXITCODE -ne 0) {
        throw "pip not found"
    }
    Write-Host "Found pip: $pipVersion" -ForegroundColor Green
} catch {
    Write-Host "Error: pip not found. Make sure Python was installed with 'Add to PATH' option." -ForegroundColor Red
    pause
    exit 1
}

# Check if dependencies are installed
Write-Host "Checking dependencies..." -ForegroundColor Cyan
try {
    $torchCheck = & pip show torch 2>&1
    if ($LASTEXITCODE -ne 0) {
        throw "PyTorch not found"
    }
    Write-Host "Found PyTorch" -ForegroundColor Green
} catch {
    Write-Host "PyTorch not found, installing dependencies..." -ForegroundColor Yellow
    try {
        & pip install -r requirements.txt
        if ($LASTEXITCODE -ne 0) {
            throw "Failed to install dependencies"
        }
    } catch {
        Write-Host "Failed to install dependencies. Please check your network connection." -ForegroundColor Red
        pause
        exit 1
    }
    
    Write-Host ""
    Write-Host "Detecting GPU type and installing appropriate PyTorch version..." -ForegroundColor Cyan
    Write-Host "1. NVIDIA GPU"
    Write-Host "2. CPU only"
    Write-Host ""
    
    do {
        $choice = Read-Host "Select your GPU type (1 or 2)"
    } until ($choice -eq "1" -or $choice -eq "2")
    
    if ($choice -eq "2") {
        Write-Host "Installing CPU version of PyTorch..." -ForegroundColor Yellow
        & pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu
    } else {
        Write-Host "Installing CUDA version of PyTorch..." -ForegroundColor Yellow
        & pip install torch torchvision torchaudio --extra-index-url https://download.pytorch.org/whl/cu128
    }
}

Write-Host ""
Write-Host "Detecting system configuration..." -ForegroundColor Cyan

# Check for NVIDIA GPU
try {
    $cudaCheck = & python -c "import torch; exit(0) if torch.cuda.is_available() else exit(1)" 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "NVIDIA GPU detected" -ForegroundColor Green
        $useCpu = $false
    } else {
        Write-Host "No NVIDIA GPU detected, will start in CPU mode..." -ForegroundColor Yellow
        $useCpu = $true
    }
} catch {
    Write-Host "No NVIDIA GPU detected, will start in CPU mode..." -ForegroundColor Yellow
    $useCpu = $true
}

Write-Host ""
Write-Host "Starting ComfyUI..." -ForegroundColor Green
Write-Host "Open your browser at http://127.0.0.1:8188" -ForegroundColor Cyan

if ($useCpu) {
    & python main.py --listen 127.0.0.1 --port 8188 --cpu
} else {
    & python main.py --listen 127.0.0.1 --port 8188
}

Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")