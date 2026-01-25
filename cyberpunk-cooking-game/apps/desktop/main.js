const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

// 定义中文菜单模板
const menuTemplate = [
    {
        label: '文件',
        submenu: [
            { label: '退出', accelerator: 'CmdOrCtrl+Q', click: () => { app.quit(); } }
        ]
    },
    {
        label: '编辑',
        submenu: [
            { label: '撤销', role: 'undo' },
            { label: '重做', role: 'redo' },
            { type: 'separator' },
            { label: '剪切', role: 'cut' },
            { label: '复制', role: 'copy' },
            { label: '粘贴', role: 'paste' },
            { label: '全选', role: 'selectAll' }
        ]
    },
    {
        label: '视图',
        submenu: [
            { label: '重新加载', role: 'reload' },
            { label: '强制重新加载', role: 'forceReload' },
            { label: '切换开发者工具', role: 'toggleDevTools' },
            { type: 'separator' },
            { label: '实际大小', role: 'resetZoom' },
            { label: '放大', role: 'zoomIn' },
            { label: '缩小', role: 'zoomOut' },
            { type: 'separator' },
            { label: '切换全屏', role: 'togglefullscreen' }
        ]
    },
    {
        label: '窗口',
        submenu: [
            { label: '最小化', role: 'minimize' },
            { label: '关闭', role: 'close' }
        ]
    },
    {
        label: '帮助',
        submenu: [
            {
                label: '关于',
                click: async () => {
                    const { dialog } = require('electron');
                    dialog.showMessageBox({
                        title: '关于',
                        message: '量子配送：觉醒纪元',
                        detail: '版本 1.0.0\n一款赛博朋克风格的模拟经营游戏。'
                    });
                }
            }
        ]
    }
];

function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 1280,
        height: 720,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: false
        },
        backgroundColor: '#111827',
        title: '量子配送：觉醒纪元',
    });

    const indexPath = path.resolve(__dirname, '../../client/dist/index.html');
    console.log('[Main] Loading:', indexPath);

    mainWindow.loadFile(indexPath).catch(err => {
        console.error('[Main] Load error:', err);
    });

    mainWindow.webContents.on('did-fail-load', (e, code, desc) => {
        console.log('[Main] Page load failed:', code, desc);
    });

    // mainWindow.webContents.openDevTools();
}

app.whenReady().then(() => {
    const menu = Menu.buildFromTemplate(menuTemplate);
    Menu.setApplicationMenu(menu);
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});
