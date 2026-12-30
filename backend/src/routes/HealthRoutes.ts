import { Router } from "express";
import { HealthController } from "../controleur/HealthController.js";

export class HealthRoutes {
  readonly router = Router();

  constructor(controller: HealthController) {
    this.router.get("/health", controller.show);
  }
}
