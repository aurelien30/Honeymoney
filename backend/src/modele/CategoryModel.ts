import type { PrismaClient } from "../generated/prisma/client.js";
import type { CreateCategory, UpdateCategory } from "../validators/CategoryValidator.js";

// Champs lus : userId ne sort pas de la base.
const select = { id: true, name: true, type: true, color: true, icon: true } as const;

/** Modèle : chaque requête est limitée au propriétaire. */
export class CategoryModel {
  constructor(private readonly client: PrismaClient) {}

  findAll(userId: string) {
    return this.client.category.findMany({ where: { userId }, select, orderBy: { name: "asc" } });
  }

  create(userId: string, data: CreateCategory) {
    return this.client.category.create({ data: { ...data, userId }, select });
  }

  async update(userId: string, id: string, data: UpdateCategory) {
    // updateMany permet de filtrer sur l'identifiant ET le propriétaire.
    const { count } = await this.client.category.updateMany({ where: { id, userId }, data });
    return count ? this.client.category.findFirst({ where: { id, userId }, select }) : null;
  }

  async isUsed(userId: string, categoryId: string): Promise<boolean> {
    const where = { userId, categoryId };
    const transactions = await this.client.transaction.count({ where });
    const budgets = await this.client.budget.count({ where });
    return transactions + budgets > 0;
  }

  async delete(userId: string, id: string): Promise<boolean> {
    const { count } = await this.client.category.deleteMany({ where: { id, userId } });
    return count > 0;
  }
}
