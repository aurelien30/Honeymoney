import type { ApiClient } from "./ApiClient";

export interface Category {
  id: string;
  name: string;
  type: "INCOME" | "EXPENSE";
  color: string;
  icon: string;
}

export type CategoryInput = Omit<Category, "id">;

/** Modèle : les quatre opérations sur les catégories. */
export class CategoryModel {
  constructor(private readonly api: ApiClient) {}

  list() {
    return this.api.send<Category[]>("GET", "/categories");
  }

  async create(input: CategoryInput): Promise<void> {
    await this.api.send("POST", "/categories", input);
  }

  async update(id: string, { name, color, icon }: CategoryInput): Promise<void> {
    // Le type n'est pas envoyé : le serveur interdit de le changer.
    await this.api.send("PATCH", `/categories/${id}`, { name, color, icon });
  }

  async delete(id: string): Promise<void> {
    await this.api.send("DELETE", `/categories/${id}`);
  }
}
