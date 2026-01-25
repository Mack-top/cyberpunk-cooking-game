# Android和iOS目录说明

## 📱 移动端项目目录结构

您的项目包含完整的移动端原生项目文件夹：

### 📂 android/ - Android原生项目

```
android/
├── app/                          # Android应用主模块
│   ├── src/main/
│   │   ├── AndroidManifest.xml   # Android清单文件
│   │   ├── MainActivity.java     # 主Activity
│   │   └── res/                  # Android资源文件
│   └── build.gradle              # 应用级Gradle配置
├── gradle/                       # Gradle包装器
├── build.gradle                  # 项目级Gradle配置
├── settings.gradle               # Gradle设置
├── variables.gradle              # Capacitor版本变量
├── gradlew                       # Gradle包装器脚本(Unix)
└── gradlew.bat                   # Gradle包装器脚本(Windows)
```

**关键配置信息**:

- **应用ID**: `com.cyberpunk.cooking`
- **应用名称**: 量子配送：觉醒纪元
- **版本号**: 1.0 (versionCode: 1)
- **最小SDK**: 按Capacitor配置
- **目标SDK**: 按Capacitor配置
- **权限**: INTERNET（已配置）

### 📂 ios/ - iOS原生项目

```
ios/
├── App/                          # iOS应用主项目
│   ├── App.xcodeproj/            # Xcode项目文件
│   ├── App/                      # 应用源代码
│   │   ├── AppDelegate.swift     # 应用委托
│   │   ├── Info.plist            # iOS配置文件
│   │   └── Assets.xcassets/      # 资源文件
│   └── Podfile                   # CocoaPods依赖
└── capacitor-cordova-ios-plugins/# Capacitor插件
```

**关键配置信息**:

- **Bundle ID**: `com.cyberpunk.cooking`
- **应用名称**: 量子配送：觉醒纪元
- **需要**: Xcode (仅Mac系统)

---

## 🚀 如何使用这些目录

### 方法1: 使用快速启动脚本

运行项目根目录的 `quick-start.bat`:

1. **选项5** - 同步Capacitor（将Web构建复制到移动端）
2. **选项6** - 打开Android Studio

### 方法2: 使用命令行

#### Android开发流程

```bash
# 1. 构建Web应用
cd client
npm run build

# 2. 同步到Android
npx cap sync android

# 3. 打开Android Studio
npx cap open android

# 或直接用一键命令
npm run package:android
```

在Android Studio中:

1. 等待Gradle同步完成
2. 选择模拟器或真机
3. 点击运行按钮 ▶️

#### iOS开发流程 (仅Mac)

```bash
# 1. 构建Web应用
cd client
npm run build

# 2. 同步到iOS
npx cap sync ios

# 3. 打开Xcode
npx cap open ios

# 或直接用一键命令
npm run package:ios
```

在Xcode中:

1. 选择模拟器或真机
2. 点击运行按钮 ▶️

---

## 📝 重要文件说明

### Android

#### `android/app/src/main/AndroidManifest.xml`

- 应用权限配置
- Activity配置
- 当前权限: INTERNET

#### `android/app/build.gradle`

- 应用ID: `com.cyberpunk.cooking`
- 版本管理
- 依赖配置

#### `android/variables.gradle`

- Capacitor版本配置
- Android SDK版本设置

### iOS

#### `ios/App/App/Info.plist`

- 应用配置
- 权限请求说明

#### `ios/App/Podfile`

- CocoaPods依赖管理

---

## 🔧 常见操作

### 更新应用名称

**Android** - 编辑 `android/app/src/main/res/values/strings.xml`:

```xml
<string name="app_name">量子配送：觉醒纪元</string>
```

**iOS** - 在Xcode中修改Display Name

### 更新应用图标

**Android**:

- 替换 `android/app/src/main/res/mipmap-*/ic_launcher.png`

**iOS**:

- 在 `ios/App/App/Assets.xcassets/AppIcon.appiconset/` 中替换图标

### 添加权限

**Android** - 在 `AndroidManifest.xml` 添加:

```xml
<uses-permission android:name="android.permission.CAMERA" />
```

**iOS** - 在 `Info.plist` 添加:

```xml
<key>NSCameraUsageDescription</key>
<string>需要相机权限用于扫描</string>
```

### 修改应用ID/Bundle ID

使用Capacitor命令:

```bash
npx cap sync --deployment
```

或手动在配置文件中修改。

---

## ✅ 当前状态检查

### Android项目状态

- ✅ 项目结构完整
- ✅ Gradle配置正确
- ✅ AndroidManifest.xml配置完整
- ✅ 应用ID设置: com.cyberpunk.cooking
- ✅ INTERNET权限已配置

### iOS项目状态

- ✅ 项目结构完整
- ✅ Xcode项目文件存在
- ✅ Bundle ID设置: com.cyberpunk.cooking
- ⚠️ 需要Mac系统和Xcode才能开发

---

## 📱 打包发布

### Android APK打包

```bash
# Debug版本
cd android
./gradlew assembleDebug

# Release版本（需要签名配置）
./gradlew assembleRelease
```

APK文件位置:

- Debug: `android/app/build/outputs/apk/debug/app-debug.apk`
- Release: `android/app/build/outputs/apk/release/app-release.apk`

### iOS IPA打包

在Xcode中:

1. Product → Archive
2. Distribute App
3. 选择发布方式（App Store / Ad Hoc / Enterprise）

---

## 🔍 故障排除

### Android Studio找不到项目

- 确保用Android Studio打开 `android` 文件夹
- 等待Gradle同步完成
- 如果失败，尝试 File → Invalidate Caches / Restart

### iOS项目报错

- 确保安装了Xcode
- 运行 `pod install` 在 `ios/App/` 目录
- 确保Mac系统版本兼容

### 同步失败

```bash
# 清理并重新同步
cd client
rm -rf android ios
npx cap add android
npx cap add ios
npx cap sync
```

---

## 📚 相关文档

- [Capacitor官方文档](https://capacitorjs.com/docs)
- [Android开发文档](https://developer.android.com/)
- [iOS开发文档](https://developer.apple.com/documentation/)

---

## 🎯 下一步建议

1. **立即测试Android**:

   ```bash
   # 使用快速启动脚本
   quick-start.bat
   # 选择选项5同步，然后选项6打开Android Studio
   ```

2. **自定义应用图标和启动画面**:
   - 准备不同尺寸的应用图标
   - 设计应用启动画面

3. **配置应用签名**（发布前必需）:
   - Android: 生成keystore文件
   - iOS: 配置证书和描述文件

4. **测试真机部署**:
   - Android: 启用USB调试
   - iOS: 配置开发者账号
