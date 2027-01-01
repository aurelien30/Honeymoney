import type { PrismaClient } from "../generated/prisma/client.js";

/** Modèle : accès à la table users. */
export class UserModel {
  constructor(private readonly client: PrismaClient) {}

  count() {
    return this.client.user.count();
  }

  create(data: { username: string; email: string; passwordHash: string }) {
    // select : le hachage ne ressort jamais de cette méthode.
    return this.client.user.create({ data, select: { id: true, username: true, email: true } });
  }

  // Seule lecture du hachage, réservée à la connexion.
  findByEmail(email: string) {
    return this.client.user.findUnique({
      where: { email },
      select: { id: true, username: true, email: true, passwordHash: true },
    });
  }
}
