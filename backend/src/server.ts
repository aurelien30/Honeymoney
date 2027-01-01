import { App } from "./config/App.js";

const port = Number(process.env.PORT ?? 3000);
// Sans adresse de base, on arrête tout de suite avec un message clair.
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL est manquante");

new App(databaseUrl).listen(port);
