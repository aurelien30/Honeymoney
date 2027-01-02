import type { Request, Response } from "express";
import { AppError } from "../services/AppError.js";
import type { CategoryService } from "../services/CategoryService.js";
import * as schemas from "../validators/CategoryValidator.js";
import type { CategoryView } from "../vue/CategoryView.js";

/** Contrôleur : valide la demande et choisit le code de réponse. */
export class CategoryController {
  constructor(
    private readonly service: CategoryService,
    private readonly view: CategoryView,
  ) {}

  list = async (_request: Request, response: Response): Promise<void> => {
    const categories = await this.service.list(response.locals.user.id);
    response.json(categories.map((category) => this.view.render(category)));
  };

  create = async (request: Request, response: Response): Promise<void> => {
    const body = schemas.createCategorySchema.safeParse(request.body);
    if (!body.success) throw new AppError(422, "Catégorie invalide");

    const category = await this.service.create(response.locals.user.id, body.data);
    response.status(201).json(this.view.render(category));
  };

  update = async (request: Request, response: Response): Promise<void> => {
    const body = schemas.updateCategorySchema.safeParse(request.body);
    if (!body.success) throw new AppError(422, "Modification invalide");

    const id = this.readId(request);
    const category = await this.service.update(response.locals.user.id, id, body.data);
    response.json(this.view.render(category));
  };

  delete = async (request: Request, response: Response): Promise<void> => {
    await this.service.delete(response.locals.user.id, this.readId(request));
    response.status(204).end();
  };

  // Un identifiant mal formé ne doit pas atteindre la base.
  private readId(request: Request): string {
    const id = schemas.idSchema.safeParse(request.params.id);
    if (!id.success) throw new AppError(404, "Catégorie introuvable");
    return id.data;
  }
}
