const { app, BrowserWindow } = require("electron");
const path = require("path");
const { getServerPath } = require("./paths");
const { startServer, stopServer } = require("./launcher");

function createWindow() {

    const win = new BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 1100,
        minHeight: 700,
        show: false,
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    const startUrl =
        process.env.ELECTRON_START_URL ||
        `file://${path.join(__dirname, "../client/dist/index.html")}`;

    win.loadURL(startUrl);

    win.once("ready-to-show", () => {
        win.show();
    });

    win.webContents.on("did-fail-load", (_event, code, desc) => {
        console.error("Failed to load:", code, desc);
    });

    if (!app.isPackaged) {
        win.webContents.openDevTools();
    }
}

app.whenReady().then(async () => {
    if (app.isPackaged) {
        await startServer();
    }

    createWindow();
});

app.on("before-quit", () => {
    stopServer();
});

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});

app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});