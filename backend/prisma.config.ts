import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  // Dossier prévu par le cahier des charges.
  migrations: { path: "database/migrations" },
  // Vide pendant "generate", qui n'a pas besoin de la base.
  datasource: { url: process.env.DATABASE_URL ?? "" },
});
