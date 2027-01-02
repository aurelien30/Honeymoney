import type { Request, Response } from "express";
import type { AuthService } from "../services/AuthService.js";
import { registerSchema } from "../validators/AuthValidator.js";
import type { UserView } from "../vue/UserView.js";

/** Contrôleur : vérifie la demande puis appelle le service. */
export class AuthController {
  constructor(
    private readonly service: AuthService,
    private readonly view: UserView,
  ) {}

  // Indique seulement si un compte existe, sans aucune information personnelle.
  status = async (_request: Request, response: Response): Promise<void> => {
    response.status(200).json({ hasAccount: await this.service.hasAccount() });
  };

  register = async (request: Request, response: Response): Promise<void> => {
    const result = registerSchema.safeParse(request.body);

    if (!result.success) {
      // On indique le champ fautif, sans renvoyer la valeur saisie.
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));
      response.status(422).json({ errors });
      return;
    }

    const user = await this.service.register(result.data);
    response.status(201).json(this.view.render(user));
  };
}
