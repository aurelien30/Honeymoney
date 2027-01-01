import { Router } from "express";
import type { AuthController } from "../controleur/AuthController.js";

export class AuthRoutes {
  readonly router = Router();

  constructor(controller: AuthController) {
    this.router.post("/register", controller.register);
  }
}
