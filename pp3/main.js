const { app, BrowserWindow, shell, Menu } = require('electron');
function create() {
  const w = new BrowserWindow({ width: 1500, height: 900, backgroundColor: '#1b1f27', title: 'Pocket Presenter AI',
    webPreferences: { nodeIntegration: true, contextIsolation: false, webSecurity: false } });
  Menu.setApplicationMenu(null);
  w.loadFile('index.html');
  w.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
}
app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
