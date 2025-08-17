# ==============================================================================
# AI Dream Team - One-Click Environment Setup Script (Windows PowerShell)
#
# Author: CodeBuddy
# Date: 2025/08/17
#
# Function:
#   - Automatically checks and installs all core dependencies for the SuperClaude framework.
#   - Configures the Python environment and installs the framework itself.
#   - Allows for rapid deployment of the AI team on any new Windows machine.
#
# How to use:
#   1. This script is best run via the 'start-install.bat' file.
#   2. Simply double-click 'start-install.bat'.
# ==============================================================================

# --- Preamble: Set Execution Policy ---
# This allows the script to run in the current session. It's safe.
Write-Host "INFO: Preparing to run setup script..." -ForegroundColor Cyan
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process -Force

# --- Function: Check if a command exists ---
function Test-CommandExists {
    param ($command)
    return (Get-Command $command -ErrorAction SilentlyContinue)
}

# --- Step 1: Check for Chocolatey (The Windows Package Manager) ---
Write-Host "`n--- Step 1: Checking for Chocolatey ---" -ForegroundColor Green
if (-not (Test-CommandExists "choco")) {
    Write-Host "WARNING: Chocolatey (Windows Package Manager) not found." -ForegroundColor Yellow
    Write-Host "INFO: Chocolatey simplifies the installation of Python and Node.js." -ForegroundColor Cyan
    Write-Host "INFO: Please visit https://chocolatey.org/install, follow the instructions to install it, then re-run this script." -ForegroundColor Cyan
    Read-Host "After installing Chocolatey, press Enter to continue..."
} else {
    Write-Host "OK: Chocolatey is installed." -ForegroundColor Green
}

# --- Step 2: Check for Python ---
Write-Host "`n--- Step 2: Checking for Python ---" -ForegroundColor Green
if (-not (Test-CommandExists "python")) {
    Write-Host "WARNING: Python not found." -ForegroundColor Yellow
    Write-Host "INFO: Attempting to install Python 3.11 using Chocolatey..." -ForegroundColor Cyan
    choco install python --version=3.11 -y
    Write-Host "OK: Python installation complete." -ForegroundColor Green
} else {
    Write-Host "OK: Python is installed." -ForegroundColor Green
}

# --- Step 3: Check for Node.js ---
Write-Host "`n--- Step 3: Checking for Node.js ---" -ForegroundColor Green
if (-not (Test-CommandExists "node")) {
    Write-Host "WARNING: Node.js not found." -ForegroundColor Yellow
    Write-Host "INFO: Attempting to install Node.js (LTS) using Chocolatey..." -ForegroundColor Cyan
    choco install nodejs-lts -y
    Write-Host "OK: Node.js installation complete." -ForegroundColor Green
} else {
    Write-Host "OK: Node.js is installed." -ForegroundColor Green
}

# --- Step 4: Check for Claude CLI ---
Write-Host "`n--- Step 4: Checking for Claude CLI ---" -ForegroundColor Green
if (-not (Test-CommandExists "claude")) {
    Write-Host "WARNING: Claude CLI not found." -ForegroundColor Yellow
    Write-Host "INFO: Attempting to globally install Claude CLI using npm..." -ForegroundColor Cyan
    npm install -g @anthropic-ai/claude-cli
    Write-Host "OK: Claude CLI installation complete." -ForegroundColor Green
} else {
    Write-Host "OK: Claude CLI is installed." -ForegroundColor Green
}

# --- Step 5: Install the SuperClaude Framework ---
Write-Host "`n--- Step 5: Installing SuperClaude Framework ---" -ForegroundColor Green

# Change directory to the script's own location to ensure pip runs in the correct folder.
# $PSScriptRoot is an automatic variable in PowerShell that contains the script's directory.
Write-Host "INFO: Changing directory to the framework's root..." -ForegroundColor Cyan
Set-Location $PSScriptRoot
Write-Host "OK: Current directory is now $(Get-Location)" -ForegroundColor Green

Write-Host "INFO: This will use pip to install the framework and its Python dependencies." -ForegroundColor Cyan
Write-Host "INFO: Using '-e .' installs it in 'editable' mode, so your code changes take effect immediately." -ForegroundColor Cyan
pip install -e .
if ($LASTEXITCODE -eq 0) {
    Write-Host "OK: SuperClaude framework and all Python dependencies installed successfully!" -ForegroundColor Green
} else {
    Write-Host "ERROR: SuperClaude framework installation failed. Please check the error messages above." -ForegroundColor Red
    exit 1
}

# --- Final Step: Success! ---
Write-Host "`n==============================================================================" -ForegroundColor Magenta
Write-Host "Congratulations! The AI Dream Team's 'arsenal' is fully set up!" -ForegroundColor Magenta
Write-Host "`nNext Steps:" -ForegroundColor Cyan
Write-Host "  1. (IMPORTANT) Configure API Keys: Set up necessary API keys as environment variables."
Write-Host "  2. (Optional) Run the Framework: Open a new PowerShell window and type 'SuperClaude' to start."
Write-Host "  3. (Recommended) Read the Manual: Open 'AI梦之队指挥手册.md' and give your team its first command!"
Write-Host "==============================================================================" -ForegroundColor Magenta

Read-Host "All operations are complete. Press Enter to exit."