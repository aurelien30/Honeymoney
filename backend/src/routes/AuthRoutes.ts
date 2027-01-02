import { Router } from "express";
import type { AuthController } from "../controleur/AuthController.js";

export class AuthRoutes {
  readonly router = Router();

  constructor(controller: AuthController) {
    this.router.get("/status", controller.status);
    this.router.post("/register", controller.register);
  }
}
