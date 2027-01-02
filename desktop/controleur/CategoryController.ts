import { ApiError } from "../modele/ApiClient";
import type { Category, CategoryInput, CategoryModel } from "../modele/CategoryModel";

export type CategoryState =
  | { kind: "loading" }
  | { kind: "unavailable" }
  | { kind: "ready"; categories: Category[]; message?: string; error?: string };

/** Contrôleur : exécute une action puis renvoie l'état de l'écran. */
export class CategoryController {
  constructor(private readonly model: CategoryModel) {}

  load(): Promise<CategoryState> {
    return this.refresh({});
  }

  // Sans identifiant on crée, avec un identifiant on modifie.
  save(id: string | undefined, input: CategoryInput) {
    return this.execute(
      () => (id ? this.model.update(id, input) : this.model.create(input)),
      "Catégorie enregistrée",
    );
  }

  remove(id: string) {
    return this.execute(() => this.model.delete(id), "Catégorie supprimée");
  }

  private async execute(action: () => Promise<void>, message: string): Promise<CategoryState> {
    try {
      await action();
      return this.refresh({ message });
    } catch (error) {
      const text = error instanceof ApiError ? error.message : "Serveur indisponible";
      return this.refresh({ error: text });
    }
  }

  // Relit la liste : l'écran reflète toujours la base.
  private async refresh(feedback: { message?: string; error?: string }): Promise<CategoryState> {
    try {
      return { kind: "ready", categories: await this.model.list(), ...feedback };
    } catch {
      return { kind: "unavailable" };
    }
  }
}
