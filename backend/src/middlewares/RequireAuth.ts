import type { NextFunction, Request, Response } from "express";
import { AppError } from "../services/AppError.js";
import type { SessionService } from "../services/SessionService.js";

/** Gardien : laisse passer uniquement les demandes avec un jeton valide. */
export class RequireAuth {
  constructor(private readonly sessions: SessionService) {}

  handle = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    // Format attendu : "Authorization: Bearer <jeton>".
    const [scheme, token] = request.headers.authorization?.split(" ") ?? [];
    const user = scheme === "Bearer" && token ? await this.sessions.resolve(token) : null;
    if (!user) throw new AppError(401, "Connexion requise");

    // L'identité vient du serveur, jamais d'un userId envoyé par le client.
    response.locals.user = user;
    response.locals.token = token;
    next();
  };
}
