import type { Request, Response } from "express";
import { ApplicationModel } from "../modele/ApplicationModel.js";
import { HealthView } from "../vue/HealthView.js";

export class HealthController {
  constructor(
    private readonly model: ApplicationModel,
    private readonly view: HealthView,
  ) {}

  show = (_request: Request, response: Response): void => {
    response.status(200).json(this.view.render(this.model));
  };
}
