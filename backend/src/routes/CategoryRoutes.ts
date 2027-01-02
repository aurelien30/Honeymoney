import { Router } from "express";
import type { CategoryController } from "../controleur/CategoryController.js";
import type { RequireAuth } from "../middlewares/RequireAuth.js";

export class CategoryRoutes {
  readonly router = Router();

  constructor(controller: CategoryController, guard: RequireAuth) {
    // Toutes ces routes exigent une connexion.
    this.router.use(guard.handle);
    this.router.get("/", controller.list);
    this.router.post("/", controller.create);
    this.router.patch("/:id", controller.update);
    this.router.delete("/:id", controller.delete);
  }
}
