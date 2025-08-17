#!/bin/bash

echo "ComfyUI Portable Launcher"
echo "========================"
echo

# 检查Python是否已安装
if ! command -v python3 &> /dev/null
then
    echo "错误：未找到Python。请先安装Python 3.12或更高版本。"
    echo "下载地址：https://www.python.org/downloads/"
    exit
fi

# 检查pip是否可用
if ! command -v pip3 &> /dev/null
then
    echo "错误：未找到pip。请确保Python安装时包含了pip。"
    exit
fi

# 检查依赖是否已安装
echo "检查依赖包..."
if ! pip3 show torch &> /dev/null
then
    echo "未找到PyTorch，正在安装依赖..."
    pip3 install -r requirements.txt
    if [ $? -ne 0 ]; then
        echo "安装依赖失败，请检查网络连接或手动安装。"
        exit 1
    fi
    
    echo
    echo "检测系统类型并安装相应的PyTorch版本..."
    echo "1. NVIDIA显卡"
    echo "2. AMD显卡 (仅限Linux)"
    echo "3. 仅使用CPU"
    echo
    read -p "请选择您的显卡类型 (1-3): " gpu_choice
    
    case $gpu_choice in
        1)
            echo "安装CUDA版本PyTorch..."
            pip3 install torch torchvision torchaudio --extra-index-url https://download.pytorch.org/whl/cu128
            ;;
        2)
            echo "安装ROCm版本PyTorch..."
            pip3 install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/rocm6.3
            ;;
        3)
            echo "安装CPU版本PyTorch..."
            pip3 install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu
            ;;
        *)
            echo "无效选择，安装CPU版本PyTorch..."
            pip3 install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu
            ;;
    esac
fi

echo
echo "启动ComfyUI..."
echo "打开浏览器访问 http://127.0.0.1:8188"
python3 main.py --listen 127.0.0.1 --port 8188