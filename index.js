const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('path')

const createWindow = () => {
    const win = new BrowserWindow({
        width: 170,
        height: 265,
        frame: false,
        resizable: false,

        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        }
    })

    win.loadFile('index.html')
    win.setMenuBarVisibility(false)
}

app.whenReady().then(() => {
    createWindow()
})

ipcMain.on('window-minimize', () => {
    const win = BrowserWindow.getFocusedWindow()

    if (win) {
        win.minimize()
    }
})

ipcMain.on('window-close', () => {
    const win = BrowserWindow.getFocusedWindow()

    if (win) {
        win.close()
    }
})