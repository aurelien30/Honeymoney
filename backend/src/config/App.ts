import cors from "cors";
import express from "express";
import { HealthController } from "../controleur/HealthController.js";
import { ApplicationModel } from "../modele/ApplicationModel.js";
import { DatabaseModel } from "../modele/DatabaseModel.js";
import { HealthRoutes } from "../routes/HealthRoutes.js";
import { HealthView } from "../vue/HealthView.js";
import { Database } from "./Database.js";

/** Assemble le serveur : protections, objets MVC et routes. */
export class App {
  private readonly server = express();

  constructor(databaseUrl: string) {
    // Ne pas annoncer la technologie utilisée par le serveur.
    this.server.disable("x-powered-by");
    // Autorise l'interface de développement, et elle seule.
    this.server.use(cors({ origin: "http://localhost:5173" }));

    // Assemblage : chaque objet reçoit ce dont il a besoin.
    const database = new Database(databaseUrl);
    const controller = new HealthController(
      new ApplicationModel(),
      new DatabaseModel(database.client),
      new HealthView(),
    );
    this.server.use("/api/v1", new HealthRoutes(controller).router);
  }

  /** Met le serveur à l'écoute : c'est ce qui maintient le programme en vie. */
  listen(port: number): void {
    // 0.0.0.0 permet à Docker de transmettre les requêtes au conteneur.
    this.server.listen(port, "0.0.0.0", (error) => {
      // Express 5 signale ici un échec de démarrage, par exemple un port occupé.
      if (error) throw error;
      console.log(`API HoneyMoney démarrée sur le port ${port}`);
    });
  }
}
