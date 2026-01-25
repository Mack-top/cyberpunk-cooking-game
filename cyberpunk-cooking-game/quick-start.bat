@echo off
chcp 65001 >nul
echo ======================================
echo   赛博朋克烹饪游戏 - 快速启动
echo ======================================
echo.

:menu
echo 请选择要执行的操作：
echo.
echo [1] 构建Web应用
echo [2] 启动Web开发服务器
echo [3] 预览Web构建
echo [4] 启动Electron桌面应用
echo [5] 同步Capacitor（移动端）
echo [6] 打开Android Studio
echo [7] 执行完整验证流程
echo [0] 退出
echo.
set /p choice=请输入选项 (0-7): 

if "%choice%"=="1" goto build_web
if "%choice%"=="2" goto dev_web
if "%choice%"=="3" goto preview_web
if "%choice%"=="4" goto dev_desktop
if "%choice%"=="5" goto sync_cap
if "%choice%"=="6" goto open_android
if "%choice%"=="7" goto full_validation
if "%choice%"=="0" goto end
echo 无效选项，请重新选择。
goto menu

:build_web
echo.
echo [执行] 构建Web应用...
cd client
call npm run build
cd ..
echo.
pause
goto menu

:dev_web
echo.
echo [执行] 启动Web开发服务器...
echo 服务器将在 http://localhost:8001 运行
cd client
call npm run dev
cd ..
goto menu

:preview_web
echo.
echo [执行] 预览Web构建...
cd client
call npm run preview
cd ..
goto menu

:dev_desktop
echo.
echo [执行] 启动Electron桌面应用...
call npm run dev:desktop
goto menu

:sync_cap
echo.
echo [执行] 同步Capacitor...
cd client
call npx cap sync
echo ✓ 同步完成
cd ..
echo.
pause
goto menu

:open_android
echo.
echo [执行] 打开Android Studio...
cd client
call npx cap open android
cd ..
goto menu

:full_validation
echo.
echo [执行] 完整验证流程...
echo.
echo [1/5] 构建Web应用...
cd client
call npm run build
if errorlevel 1 (
    echo ✗ 构建失败
    pause
    goto menu
)
echo ✓ 构建成功
echo.

echo [2/5] 同步Capacitor...
call npx cap sync
if errorlevel 1 (
    echo ✗ 同步失败
) else (
    echo ✓ 同步成功
)
echo.

echo [3/5] 检查构建产物...
if exist "dist\index.html" (
    echo ✓ 找到构建文件
) else (
    echo ✗ 未找到构建文件
)
echo.

echo [4/5] 检查移动端项目...
if exist "android\app" (
    echo ✓ Android项目存在
) else (
    echo ✗ Android项目不存在
)
echo.

echo [5/5] 检查桌面应用...
cd ..
if exist "apps\desktop\main.js" (
    echo ✓ Electron配置存在
) else (
    echo ✗ Electron配置不存在
)
echo.

echo ======================================
echo 验证完成！
echo ======================================
echo.
pause
goto menu

:end
echo.
echo 感谢使用！祝游戏开发顺利！
echo.
exit
