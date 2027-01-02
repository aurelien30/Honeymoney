import type { Category } from "../services/CategoryService.js";

/** Vue : liste les champs envoyés au client. */
export class CategoryView {
  render({ id, name, type, color, icon }: Category) {
    return { id, name, type, color, icon };
  }
}
