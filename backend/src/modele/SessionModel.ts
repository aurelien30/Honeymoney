import type { PrismaClient } from "../generated/prisma/client.js";

/** Modèle : accès à la table sessions. */
export class SessionModel {
  constructor(private readonly client: PrismaClient) {}

  async create(userId: string, tokenHash: string, expiresAt: Date): Promise<void> {
    await this.client.session.create({ data: { userId, tokenHash, expiresAt } });
  }

  async findUser(tokenHash: string) {
    // "gt" (plus grand que) : les sessions expirées sont ignorées.
    const session = await this.client.session.findFirst({
      where: { tokenHash, expiresAt: { gt: new Date() } },
      select: { user: { select: { id: true, username: true, email: true } } },
    });
    return session?.user ?? null;
  }

  async delete(tokenHash: string): Promise<void> {
    await this.client.session.deleteMany({ where: { tokenHash } });
  }
}
