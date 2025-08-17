# ComfyUI 初学者操作指南

本指南将帮助您从零开始安装和使用 ComfyUI。

## 什么是 ComfyUI？

ComfyUI 是一个强大的稳定扩散模型图形界面工具，它允许您通过拖拽节点的方式创建和执行复杂的 AI 图像生成工作流程，而无需编写任何代码。

## 系统要求

- **操作系统**: Windows 10/11, macOS 10.15 或更高版本, Linux
- **内存**: 至少 8GB RAM（推荐 16GB 或更多）
- **存储空间**: 至少 10GB 可用空间
- **显卡**: 
  - 推荐 NVIDIA 显卡（支持 CUDA）
  - 也可以使用 AMD、Intel 显卡或仅使用 CPU（速度较慢）

## 安装步骤

### 方法一：使用预编译的 Windows 可执行程序（推荐）

1. 访问 [ComfyUI 发布页面](https://github.com/comfyanonymous/ComfyUI/releases)
2. 下载最新版本的 `ComfyUI_windows_portable_nvidia.7z`
3. 使用 [7-Zip](https://7-zip.org) 解压文件
4. 进入解压后的文件夹，双击运行 `run.bat` 文件

### 方法二：手动安装（适用于所有平台）

1. 安装 Python 3.12（推荐）或 3.13
2. 安装 Git
3. 克隆 ComfyUI 仓库：
   ```
   git clone https://github.com/comfyanonymous/ComfyUI.git
   cd ComfyUI
   ```
4. 安装依赖：
   ```
   pip install -r requirements.txt
   ```
5. 根据您的显卡类型安装对应的 PyTorch 版本：

   **NVIDIA 显卡用户**:
   ```
   pip install torch torchvision torchaudio --extra-index-url https://download.pytorch.org/whl/cu128
   ```

   **AMD 显卡用户 (仅限 Linux)**:
   ```
   pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/rocm6.3
   ```

   **Intel 显卡用户**:
   ```
   pip install --pre torch torchvision torchaudio --index-url https://download.pytorch.org/whl/nightly/xpu
   ```

   **Apple Silicon (M1/M2) 用户**:
   按照 [Apple Developer 指南](https://developer.apple.com/metal/pytorch/) 安装 PyTorch

   **仅使用 CPU**:
   ```
   pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu
   ```

6. 启动 ComfyUI:
   ```
   python main.py
   ```

## 下载模型文件

要使用 ComfyUI，您需要下载 AI 模型文件：

1. 创建以下文件夹结构：
   ```
   ComfyUI/
   ├── models/
   │   ├── checkpoints/     # 主模型文件
   │   ├── vae/            # VAE 模型
   │   ├── lora/           # LoRA 模型
   │   ├── embeddings/     # 文本嵌入模型
   │   └── ...             # 其他模型类型
   ```

2. 下载模型文件并放入对应文件夹：
   - 常见模型可以从 [Hugging Face](https://huggingface.co/) 或其他 AI 模型网站下载
   - 推荐初学者使用 `sd1.5` 或 `sdxl` 模型开始

## 启动 ComfyUI

根据您的硬件配置，使用以下命令之一启动 ComfyUI：

- **NVIDIA 显卡**:
  ```
  python main.py
  ```

- **AMD/Intel 显卡**:
  根据安装说明使用相应的命令

- **仅使用 CPU**（较慢）:
  ```
  python main.py --cpu
  ```

启动后，打开浏览器访问 `http://127.0.0.1:8188` 即可使用 ComfyUI。

## 基本操作流程

1. **加载模型**:
   - 在界面左侧找到 "Load Checkpoint" 节点
   - 双击节点选择您下载的模型文件

2. **添加提示词**:
   - 添加 "CLIP Text Encode" 节点用于正向提示词
   - 添加另一个 "CLIP Text Encode" 节点用于负向提示词

3. **设置采样参数**:
   - 添加 "KSampler" 节点设置采样器、步数等参数

4. **设置图像尺寸**:
   - 添加 "Empty Latent Image" 节点设置生成图像的尺寸

5. **连接节点**:
   - 将节点间的输入输出端口用线连接起来

6. **生成图像**:
   - 添加 "Save Image" 节点保存结果
   - 点击顶部的 "Queue Prompt" 按钮开始生成

## 常用快捷键

- `Ctrl + Enter`: 开始生成
- `Ctrl + S`: 保存工作流
- `Ctrl + O`: 加载工作流
- `Ctrl + Z`: 撤销
- `Delete`: 删除选中节点
- `Space`: 按住空格键可以拖动画布

## 常见问题

### 1. 启动时出现 "Torch not compiled with CUDA enabled" 错误

这表示您安装的 PyTorch 不支持 CUDA。请重新安装正确的 PyTorch 版本：
```
pip uninstall torch torchvision torchaudio
pip install torch torchvision torchaudio --extra-index-url https://download.pytorch.org/whl/cu128
```

### 2. 生成图像时内存不足

尝试以下方法：
- 使用 `--lowvram` 参数启动: `python main.py --lowvram`
- 降低图像尺寸
- 使用更少的采样步数

### 3. 如何使用中文提示词？

ComfyUI 完全支持中文提示词。在 "CLIP Text Encode" 节点的文本框中直接输入中文即可。

## 学习资源

- [官方示例工作流](https://comfyanonymous.github.io/ComfyUI_examples/)
- [Discord 社区](https://www.comfy.org/discord)
- [Matrix 社区](https://app.element.io/#/room/%23comfyui_space%3Amatrix.org)

## 结语

现在您已经掌握了 ComfyUI 的基本使用方法。建议从简单的文本到图像生成开始，逐步尝试更复杂的工作流。ComfyUI 的强大之处在于其灵活性，您可以创建各种各样的 AI 图像生成工作流。