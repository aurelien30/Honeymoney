import { App } from "./config/App.js";

const port = Number(process.env.PORT ?? 3000);
new App().listen(port);
