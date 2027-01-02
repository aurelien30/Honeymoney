import cors from "cors";
import express from "express";
import { AuthController } from "../controleur/AuthController.js";
import { CategoryController } from "../controleur/CategoryController.js";
import { HealthController } from "../controleur/HealthController.js";
import { SessionController } from "../controleur/SessionController.js";
import { ErrorHandler } from "../middlewares/ErrorHandler.js";
import { LoginLimiter } from "../middlewares/LoginLimiter.js";
import { RequireAuth } from "../middlewares/RequireAuth.js";
import { ApplicationModel } from "../modele/ApplicationModel.js";
import { CategoryModel } from "../modele/CategoryModel.js";
import { DatabaseModel } from "../modele/DatabaseModel.js";
import { SessionModel } from "../modele/SessionModel.js";
import { UserModel } from "../modele/UserModel.js";
import { AuthRoutes } from "../routes/AuthRoutes.js";
import { CategoryRoutes } from "../routes/CategoryRoutes.js";
import { HealthRoutes } from "../routes/HealthRoutes.js";
import { SessionRoutes } from "../routes/SessionRoutes.js";
import { AuthService } from "../services/AuthService.js";
import { CategoryService } from "../services/CategoryService.js";
import { HealthView } from "../vue/HealthView.js";
import { LoginService } from "../services/LoginService.js";
import { SessionService } from "../services/SessionService.js";
import { CategoryView } from "../vue/CategoryView.js";
import { UserView } from "../vue/UserView.js";
import { Database } from "./Database.js";

/** Assemble le serveur : protections, objets MVC et routes. */
export class App {
  private readonly server = express();

  constructor(databaseUrl: string) {
    // Ne pas annoncer la technologie utilisée par le serveur.
    this.server.disable("x-powered-by");
    // Seules les deux interfaces HoneyMoney : développement et application compilée.
    this.server.use(cors({ origin: ["http://localhost:5173", "app://honeymoney"] }));
    // Lit le JSON reçu, avec une taille limitée.
    this.server.use(express.json({ limit: "10kb" }));

    // Assemblage : chaque objet reçoit ce dont il a besoin.
    const database = new Database(databaseUrl);
    const controller = new HealthController(
      new ApplicationModel(),
      new DatabaseModel(database.client),
      new HealthView(),
    );
    this.server.use("/api/v1", new HealthRoutes(controller).router);
    const auth = new AuthController(
      new AuthService(new UserModel(database.client)),
      new UserView(),
    );
    this.server.use("/api/v1/auth", new AuthRoutes(auth).router);
    // Connexion et sessions.
    const sessions = new SessionService(new SessionModel(database.client));
    const session = new SessionController(
      new LoginService(new UserModel(database.client), sessions),
      sessions,
      new UserView(),
    );
    const routes = new SessionRoutes(session, new LoginLimiter(), new RequireAuth(sessions));
    this.server.use("/api/v1", routes.router);
    // Catégories, protégées par le même gardien.
    const categories = new CategoryController(
      new CategoryService(new CategoryModel(database.client)),
      new CategoryView(),
    );
    this.server.use(
      "/api/v1/categories",
      new CategoryRoutes(categories, new RequireAuth(sessions)).router,
    );
    this.server.use(new ErrorHandler().handle);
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
