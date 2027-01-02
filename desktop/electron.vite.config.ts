import { resolve } from "node:path";
import { defineConfig } from "electron-vite";
import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";

// CSP : liste de ce que la page a le droit de charger (protection contre les XSS).
function securityPolicy(): Plugin {
  return {
    name: "honeymoney-csp",
    transformIndexHtml(_html, context) {
      const isDev = Boolean(context.server);
      // Le rechargement à chaud de React exige ces permissions, en développement seulement.
      const script = isDev ? "'self' 'unsafe-inline'" : "'self'";
      const socket = isDev ? " ws://localhost:5173" : "";

      return [
        {
          tag: "meta",
          attrs: {
            "http-equiv": "Content-Security-Policy",
            content: `default-src 'self'; script-src ${script}; style-src 'self' 'unsafe-inline'; connect-src 'self' http://127.0.0.1:3000${socket}; object-src 'none'; base-uri 'none'; form-action 'none'`,
          },
          injectTo: "head-prepend",
        },
      ];
    },
  };
}

export default defineConfig({
  // Processus principal : gère les fenêtres.
  main: {
    build: { rolldownOptions: { input: { index: resolve("electron/main.ts") } } },
  },
  // Renderer : la page React affichée dans la fenêtre.
  renderer: {
    root: "vue",
    plugins: [react(), securityPolicy()],
    // Port fixe : le backend n'autorisera que cette origine.
    server: { port: 5173, strictPort: true },
    build: { rolldownOptions: { input: resolve("vue/index.html") } },
  },
});
