import type { CreateCategory, UpdateCategory } from "../validators/CategoryValidator.js";
import { AppError } from "./AppError.js";

export interface Category extends Omit<CreateCategory, "icon"> {
  id: string;
  icon: string;
}

export interface CategoryStore {
  findAll(userId: string): Promise<Category[]>;
  create(userId: string, data: CreateCategory): Promise<Category>;
  update(userId: string, id: string, data: UpdateCategory): Promise<Category | null>;
  isUsed(userId: string, id: string): Promise<boolean>;
  delete(userId: string, id: string): Promise<boolean>;
}

/** Service : règles métier des catégories. */
export class CategoryService {
  constructor(private readonly categories: CategoryStore) {}

  list(userId: string) {
    return this.categories.findAll(userId);
  }

  create(userId: string, data: CreateCategory) {
    return this.categories.create(userId, data);
  }

  async update(userId: string, id: string, data: UpdateCategory) {
    const category = await this.categories.update(userId, id, data);
    // La catégorie d'un autre est traitée comme inexistante.
    if (!category) throw new AppError(404, "Catégorie introuvable");
    return category;
  }

  async delete(userId: string, id: string): Promise<void> {
    // Règle du cahier des charges : une catégorie utilisée reste en place.
    if (await this.categories.isUsed(userId, id)) {
      throw new AppError(409, "Catégorie utilisée : suppression impossible");
    }
    if (!(await this.categories.delete(userId, id))) {
      throw new AppError(404, "Catégorie introuvable");
    }
  }
}
