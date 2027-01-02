import type { NextFunction, Request, Response } from "express";
import { AppError } from "../services/AppError.js";

/** Traite toutes les erreurs au même endroit. */
export class ErrorHandler {
  // Express reconnaît un gestionnaire d'erreurs à ses quatre paramètres.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  handle = (error: unknown, _request: Request, response: Response, _next: NextFunction): void => {
    if (error instanceof AppError) {
      response.status(error.status).json({ message: error.message });
      return;
    }

    // P2002 : code Prisma d'une valeur en double.
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
      response.status(409).json({ message: "Cet élément existe déjà" });
      return;
    }

    // Erreurs de lecture d'Express : JSON mal formé, corps trop gros.
    const status =
      typeof error === "object" &&
      error !== null &&
      "status" in error &&
      typeof error.status === "number"
        ? error.status
        : undefined;
    if (status && status < 500) {
      response.status(status).json({ message: "Requête invalide" });
      return;
    }

    // Détail dans les logs seulement, sans le contenu de la requête.
    console.error(error instanceof Error ? error.name : "Erreur inconnue");
    response.status(500).json({ message: "Erreur interne" });
  };
}
