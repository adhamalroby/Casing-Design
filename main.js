const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

let win;
const page = (f) => path.join(__dirname, 'app', f);

const HOME_BTN_JS = `(()=>{
  if(document.getElementById('__home_btn'))return;
  const b=document.createElement('button');
  b.id='__home_btn';b.textContent='⌂ Home';
  b.style.cssText='position:fixed;left:12px;bottom:12px;z-index:2147483647;padding:7px 13px;border-radius:999px;border:1px solid rgba(128,128,128,.4);background:rgba(20,22,30,.85);color:#fff;font:600 12px Inter,system-ui,sans-serif;cursor:pointer;opacity:.55;backdrop-filter:blur(6px)';
  b.onmouseenter=()=>b.style.opacity=1;b.onmouseleave=()=>b.style.opacity=.55;
  b.onclick=()=>{location.href=${JSON.stringify('')}||'launcher.html'};
  document.body.appendChild(b);
})();`;

function goHome() {
  if (win) win.loadFile(page('launcher.html'));
}

function createWindow() {
  win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    backgroundColor: '#050507',
    title: 'Casing Design Suite',
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  });

  win.loadFile(page('launcher.html'));

  // Floating "Home" button on the two calculators (apps themselves stay untouched)
  win.webContents.on('did-finish-load', () => {
    const url = win.webContents.getURL();
    if (/apps\/(theoretical|graphical)\.html/.test(url)) {
      const js = HOME_BTN_JS.replace(
        /location\.href=.*?;\};/,
        "location.href='../launcher.html';};"
      );
      win.webContents.executeJavaScript(js).catch(() => {});
    }
  });

  // External links open in the system browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
}

const template = [
  {
    label: 'Suite',
    submenu: [
      { label: 'Home', accelerator: 'CmdOrCtrl+H', click: goHome },
      { label: 'Theoretical Method', accelerator: 'CmdOrCtrl+1', click: () => win && win.loadFile(page('apps/theoretical.html')) },
      { label: 'Graphical Method', accelerator: 'CmdOrCtrl+2', click: () => win && win.loadFile(page('apps/graphical.html')) },
      { type: 'separator' },
      { role: 'quit' }
    ]
  },
  { role: 'editMenu' },
  { role: 'viewMenu' },
  { role: 'windowMenu' }
];

app.whenReady().then(() => {
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
