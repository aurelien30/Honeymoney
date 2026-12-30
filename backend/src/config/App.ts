import express from "express";
import { ApplicationModel } from "../modele/ApplicationModel.js";
import { HealthView } from "../vue/HealthView.js";
import { HealthController } from "../controleur/HealthController.js";
import { HealthRoutes } from "../routes/HealthRoutes.js";
import cors from "cors";

export class App {
  private readonly server = express();

  constructor() {

    // Seule l'interface de développement peut lire les réponses depuis un navigateur.
    this.server.use(cors({ origin: "http://localhost:5173" }));
    this.server.disable("x-powered-by");
    const controller = new HealthController(new ApplicationModel(), new HealthView());
    this.server.use("/api/v1", new HealthRoutes(controller).router);
  }

  listen(port: number): void {
    this.server.listen(port, "0.0.0.0", () => {
      console.log(`API HoneyMoney demarree sur le port ${port}`);
    });
  }
}
