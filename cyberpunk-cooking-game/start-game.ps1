# 《赛博食谱：夜城送餐人》游戏启动脚本
# 此脚本会先杀死占用指定端口的进程，然后启动前端和后端服务

# 定义颜色函数
function Write-ColorOutput($ForegroundColor) {
    # 保存当前的颜色
    $fc = $host.UI.RawUI.ForegroundColor
    
    # 设置为指定的颜色
    $host.UI.RawUI.ForegroundColor = $ForegroundColor
    
    # 如果参数大于1，则输出所有参数
    if ($args.Length -gt 0) {
        Write-Output $args[0]
    }
    
    # 恢复颜色
    $host.UI.RawUI.ForegroundColor = $fc
}

# 显示欢迎信息
Write-ColorOutput Cyan "
===============================================
   《赛博食谱：夜城送餐人》游戏启动工具
===============================================
"

# 定义端口
$FRONTEND_PORT = 8001
$BACKEND_PORT = 9001

# 杀死占用前端端口的进程
Write-ColorOutput Yellow "正在检查端口 $FRONTEND_PORT 是否被占用..."
$processFrontend = Get-NetTCPConnection -LocalPort $FRONTEND_PORT -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess

if ($processFrontend) {
    $processName = (Get-Process -Id $processFrontend).ProcessName
    Write-ColorOutput Red "端口 $FRONTEND_PORT 被进程 $processName (PID: $processFrontend) 占用，正在终止..."
    Stop-Process -Id $processFrontend -Force
    Write-ColorOutput Green "已终止占用端口 $FRONTEND_PORT 的进程"
}
else {
    Write-ColorOutput Green "端口 $FRONTEND_PORT 未被占用"
}

# 杀死占用后端端口的进程
Write-ColorOutput Yellow "正在检查端口 $BACKEND_PORT 是否被占用..."
$processBackend = Get-NetTCPConnection -LocalPort $BACKEND_PORT -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess

if ($processBackend) {
    $processName = (Get-Process -Id $processBackend).ProcessName
    Write-ColorOutput Red "端口 $BACKEND_PORT 被进程 $processName (PID: $processBackend) 占用，正在终止..."
    Stop-Process -Id $processBackend -Force
    Write-ColorOutput Green "已终止占用端口 $BACKEND_PORT 的进程"
}
else {
    Write-ColorOutput Green "端口 $BACKEND_PORT 未被占用"
}

# 确保前端配置使用正确的端口
Write-ColorOutput Yellow "正在更新前端配置..."
$viteConfigPath = ".\client\vite.config.ts"
$viteConfig = Get-Content $viteConfigPath -Raw

if ($viteConfig -match "port:\s*(\d+)") {
    $currentPort = $matches[1]
    if ($currentPort -ne $FRONTEND_PORT) {
        Write-ColorOutput Yellow "前端端口配置为 $currentPort，正在修改为 $FRONTEND_PORT..."
        $viteConfig = $viteConfig -replace "port:\s*$currentPort", "port: $FRONTEND_PORT"
        $viteConfig | Set-Content $viteConfigPath
        Write-ColorOutput Green "前端端口已更新为 $FRONTEND_PORT"
    }
    else {
        Write-ColorOutput Green "前端端口已正确配置为 $FRONTEND_PORT"
    }
}

# 确保后端配置使用正确的端口
Write-ColorOutput Yellow "正在更新后端配置..."
$serverConfigPath = ".\server\src\index.js"
$serverConfig = Get-Content $serverConfigPath -Raw

if ($serverConfig -match "const PORT = .*?(\d+)") {
    $currentPort = $matches[1]
    if ($currentPort -ne $BACKEND_PORT) {
        Write-ColorOutput Yellow "后端端口配置为 $currentPort，正在修改为 $BACKEND_PORT..."
        $serverConfig = $serverConfig -replace "const PORT = .*?$currentPort", "const PORT = $BACKEND_PORT"
        $serverConfig | Set-Content $serverConfigPath
        Write-ColorOutput Green "后端端口已更新为 $BACKEND_PORT"
    }
    else {
        Write-ColorOutput Green "后端端口已正确配置为 $BACKEND_PORT"
    }
}

# 启动后端服务
Write-ColorOutput Cyan "正在启动后端服务..."
Start-Process -FilePath "powershell" -ArgumentList "-Command", "cd ./server && npm run start" -WindowStyle Normal

# 等待后端服务启动
Write-ColorOutput Yellow "等待后端服务启动 (5秒)..."
Start-Sleep -Seconds 5

# 启动前端服务
Write-ColorOutput Cyan "正在启动前端服务..."
Start-Process -FilePath "powershell" -ArgumentList "-Command", "npm run dev:web" -WindowStyle Normal

Write-ColorOutput Green "
===============================================
   《赛博食谱：夜城送餐人》游戏启动成功！
   
   前端地址: http://localhost:$FRONTEND_PORT
   后端地址: http://localhost:$BACKEND_PORT
   
   请在浏览器中访问前端地址开始游戏
===============================================
"