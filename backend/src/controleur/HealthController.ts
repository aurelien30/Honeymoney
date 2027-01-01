import type { Request, Response } from "express";
import type { ApplicationModel } from "../modele/ApplicationModel.js";
import type { DatabaseModel } from "../modele/DatabaseModel.js";
import type { HealthView } from "../vue/HealthView.js";

export class HealthController {
  constructor(
    private readonly application: ApplicationModel,
    private readonly database: DatabaseModel,
    private readonly view: HealthView,
  ) {}

  show = async (_request: Request, response: Response): Promise<void> => {
    const ready = await this.database.isReachable();
    // 503 signifie "service indisponible".
    response.status(ready ? 200 : 503).json(this.view.render(this.application, ready));
  };
}
