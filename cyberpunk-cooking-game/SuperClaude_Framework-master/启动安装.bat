@echo off
REM ==============================================================================
REM AI梦之队 - 环境配置启动器
REM
REM 功能:
REM   - 这个脚本的唯一作用，就是确保我们的PowerShell安装脚本
REM     (一键配置环境.ps1) 能在正确的中文环境下运行，避免乱码问题。
REM
REM 使用方法:
REM   - 双击运行此文件即可。
REM ==============================================================================

REM 设置控制台的编码为 UTF-8，这是解决中文乱码的关键
chcp 65001 > nul

REM 获取当前脚本所在的目录
set "SCRIPT_DIR=%~dp0"

REM 使用PowerShell来执行真正的安装脚本
echo 正在启动环境配置脚本，请稍候...
powershell.exe -ExecutionPolicy Bypass -File "%SCRIPT_DIR%一键配置环境.ps1"

echo.
echo 安装流程已结束。
pause