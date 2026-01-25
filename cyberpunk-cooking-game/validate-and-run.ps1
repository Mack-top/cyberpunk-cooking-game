# 赛博朋克烹饪游戏 - 验证和运行脚本
# 此脚本将按顺序执行所有验证步骤

Write-Host "======================================" -ForegroundColor Cyan
Write-Host "  赛博朋克烹饪游戏 - 验证脚本" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# 设置错误处理
$ErrorActionPreference = "Continue"

# 1. 检查Node.js环境
Write-Host "[1/8] 检查Node.js环境..." -ForegroundColor Yellow
node --version
npm --version
Write-Host "✓ Node.js环境检查完成" -ForegroundColor Green
Write-Host ""

# 2. 类型检查
Write-Host "[2/8] 执行TypeScript类型检查..." -ForegroundColor Yellow
Set-Location "d:\0_AI_Game\赛博\game-dev-platform\cyberpunk-cooking-game"
npm run type-check
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ 类型检查通过" -ForegroundColor Green
} else {
    Write-Host "✗ 类型检查发现问题，但继续执行..." -ForegroundColor Yellow
}
Write-Host ""

# 3. 构建Web应用
Write-Host "[3/8] 构建Web应用..." -ForegroundColor Yellow
Set-Location "client"
npm run build
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Web应用构建成功" -ForegroundColor Green
} else {
    Write-Host "✗ Web应用构建失败" -ForegroundColor Red
    exit 1
}
Write-Host ""

# 4. 检查构建产物
Write-Host "[4/8] 检查构建产物..." -ForegroundColor Yellow
if (Test-Path "dist\index.html") {
    Write-Host "✓ 找到 index.html" -ForegroundColor Green
    $distFiles = Get-ChildItem -Path "dist" -Recurse | Measure-Object
    Write-Host "  构建文件总数: $($distFiles.Count)" -ForegroundColor Cyan
} else {
    Write-Host "✗ 未找到构建产物" -ForegroundColor Red
    exit 1
}
Write-Host ""

# 5. 同步Capacitor
Write-Host "[5/8] 同步Capacitor到移动端..." -ForegroundColor Yellow
npx cap sync
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Capacitor同步成功" -ForegroundColor Green
} else {
    Write-Host "✗ Capacitor同步失败" -ForegroundColor Red
}
Write-Host ""

# 6. 检查移动端项目
Write-Host "[6/8] 检查移动端项目..." -ForegroundColor Yellow
if (Test-Path "android\app") {
    Write-Host "✓ Android项目存在" -ForegroundColor Green
} else {
    Write-Host "✗ Android项目不存在" -ForegroundColor Yellow
}
if (Test-Path "ios\App") {
    Write-Host "✓ iOS项目存在" -ForegroundColor Green
} else {
    Write-Host "✗ iOS项目不存在（可能在Windows上正常）" -ForegroundColor Yellow
}
Write-Host ""

# 7. 构建桌面应用准备
Write-Host "[7/8] 准备桌面应用..." -ForegroundColor Yellow
Set-Location ".."
if (Test-Path "apps\desktop\main.js") {
    Write-Host "✓ Electron配置文件存在" -ForegroundColor Green
} else {
    Write-Host "✗ Electron配置文件不存在" -ForegroundColor Red
}
Write-Host ""

# 8. 提供下一步操作建议
Write-Host "[8/8] 验证完成！" -ForegroundColor Yellow
Write-Host ""
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "  下一步操作建议" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "启动开发服务器（Web）：" -ForegroundColor Yellow
Write-Host "  cd client" -ForegroundColor White
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "预览构建结果（Web）：" -ForegroundColor Yellow
Write-Host "  cd client" -ForegroundColor White
Write-Host "  npm run preview" -ForegroundColor White
Write-Host ""
Write-Host "启动桌面应用：" -ForegroundColor Yellow
Write-Host "  npm run dev:desktop" -ForegroundColor White
Write-Host ""
Write-Host "打开Android项目（需要Android Studio）：" -ForegroundColor Yellow
Write-Host "  npm run cap:open:android" -ForegroundColor White
Write-Host ""
Write-Host "打开iOS项目（需要Xcode，仅Mac）：" -ForegroundColor Yellow
Write-Host "  npm run cap:open:ios" -ForegroundColor White
Write-Host ""
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "验证脚本执行完毕" -ForegroundColor Green
Write-Host "======================================" -ForegroundColor Cyan
