const { app, BrowserWindow } = require('electron');
const path = require('path');
const { execFile } = require('child_process');

let backendProcess;

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1024,
    height: 768,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  mainWindow.setMenu(null);
  mainWindow.loadFile(path.join(__dirname, '../build/index.html'));

  // ✅ Start backend.exe (assumes it's next to main.js after build)
  const backendExePath = path.join(__dirname, '../start_backend.exe');
  backendProcess = execFile(backendExePath, (err) => {
    if (err) {
      console.error('Failed to launch backend:', err);
    }
  });

  // ✅ Optional: Wait a few seconds for backend to boot
  setTimeout(() => {
    console.log('Backend started, React UI loaded.');
  }, 3000);
}

// Cleanup when app is closed
app.on('window-all-closed', () => {
  if (backendProcess) backendProcess.kill();
  if (process.platform !== 'darwin') app.quit();
});

app.whenReady().then(createWindow);
