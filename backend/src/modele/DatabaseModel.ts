import type { PrismaClient } from "../generated/prisma/client.js";

/** Modèle : seule la couche modèle interroge la base. */
export class DatabaseModel {
  constructor(private readonly client: PrismaClient) {}

  async isReachable(): Promise<boolean> {
    try {
      // Vérifie à la fois la connexion, la table et les droits.
      await this.client.category.count();
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  }
}
