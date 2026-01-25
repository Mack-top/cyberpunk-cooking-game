const { spawn } = require('child_process');
const path = require('path');
const os = require('os');

const rootPath = path.resolve(__dirname, '..');
const electron = os.platform() === 'win32'
    ? path.resolve(rootPath, 'node_modules/.bin/electron.cmd')
    : path.resolve(rootPath, 'node_modules/.bin/electron');

const appPath = path.resolve(rootPath, 'apps/desktop');

console.log('Launching Electron...');
console.log('Binary:', electron);
console.log('App path:', appPath);

// On Windows, shell: true is often needed for .cmd files
const child = spawn(electron, [appPath], {
    stdio: 'inherit',
    shell: os.platform() === 'win32',
    env: { ...process.env, ELECTRON_RUN_AS_NODE: undefined }
});

child.on('error', (err) => {
    console.error('Failed to start Electron:', err);
});

child.on('close', (code) => {
    console.log(`Electron process exited with code ${code}`);
});
