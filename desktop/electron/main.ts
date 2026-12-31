import { join } from "node:path";
import { app, BrowserWindow } from "electron";

/** Crée et configure la fenêtre de HoneyMoney. */
class MainWindow {
  open(): void {
    const window = new BrowserWindow({
      width: 1100,
      height: 720,
      // La page ne doit pas avoir accès aux pouvoirs de Node.js.
      webPreferences: { nodeIntegration: false, contextIsolation: true, sandbox: true },
    });

    // Aucune nouvelle fenêtre ni navigation vers un autre site.
    window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    window.webContents.on("will-navigate", (event) => event.preventDefault());

    // Vite fournit une adresse ; sinon on lit le fichier compilé.
    const devUrl = process.env.ELECTRON_RENDERER_URL;
    if (devUrl) {
      void window.loadURL(devUrl);
    } else {
      void window.loadFile(join(import.meta.dirname, "../renderer/index.html"));
    }
  }
}

// Electron doit être prêt avant de créer une fenêtre.
void app.whenReady().then(() => new MainWindow().open());
app.on("window-all-closed", () => app.quit());
