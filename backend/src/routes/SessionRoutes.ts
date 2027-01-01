import { Router } from "express";
import type { SessionController } from "../controleur/SessionController.js";
import type { LoginLimiter } from "../middlewares/LoginLimiter.js";
import type { RequireAuth } from "../middlewares/RequireAuth.js";

export class SessionRoutes {
  readonly router = Router();

  constructor(controller: SessionController, limiter: LoginLimiter, guard: RequireAuth) {
    this.router.post("/auth/login", limiter.handle, controller.login);
    this.router.post("/auth/logout", guard.handle, controller.logout);
    this.router.get("/users/me", guard.handle, controller.me);
  }
}
