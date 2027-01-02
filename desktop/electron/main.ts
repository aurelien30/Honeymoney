import { isAbsolute, join, relative } from "node:path";
import { pathToFileURL } from "node:url";
import { app, BrowserWindow, net, protocol, session } from "electron";

// Déclare app:// comme protocole sûr. Obligatoire avant que l'application soit prête.
protocol.registerSchemesAsPrivileged([
  { scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true } },
]);

/** Sert uniquement les fichiers compilés de l'interface. */
class AppProtocol {
  private readonly root = join(import.meta.dirname, "../renderer");

  register(): void {
    protocol.handle("app", (request) => {
      const { host, pathname } = new URL(request.url);
      const file = join(this.root, decodeURIComponent(pathname));
      const path = relative(this.root, file);

      // Refuse de sortir du dossier (attaque par "../").
      if (host !== "honeymoney" || path.startsWith("..") || isAbsolute(path)) {
        return new Response("Introuvable", { status: 404 });
      }
      return net.fetch(pathToFileURL(file).toString());
    });
  }
}

/** Crée et protège la fenêtre principale. */
class MainWindow {
  open(): void {
    const window = new BrowserWindow({
      width: 1100,
      height: 720,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        sandbox: true,
        // Pas d'outils de développement dans l'application installée.
        devTools: !app.isPackaged,
      },
    });

    // Aucune nouvelle fenêtre ni navigation.
    window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    window.webContents.on("will-navigate", (event) => event.preventDefault());

    // L'adresse de développement est ignorée dans l'application installée.
    const devUrl = app.isPackaged ? undefined : process.env.ELECTRON_RENDERER_URL;
    void window.loadURL(devUrl ?? "app://honeymoney/index.html");
  }
}

void app.whenReady().then(() => {
  new AppProtocol().register();
  // HoneyMoney n'a besoin ni de la caméra, ni du micro, ni de la position.
  session.defaultSession.setPermissionRequestHandler((_contents, _permission, allow) =>
    allow(false),
  );
  session.defaultSession.setPermissionCheckHandler(() => false);
  new MainWindow().open();
});
app.on("window-all-closed", () => app.quit());
