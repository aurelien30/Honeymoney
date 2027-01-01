import type { Request, Response } from "express";
import type { LoginService } from "../services/LoginService.js";
import type { SessionService } from "../services/SessionService.js";
import { loginSchema } from "../validators/AuthValidator.js";
import type { UserView } from "../vue/UserView.js";

/** Contrôleur : connexion, profil et déconnexion. */
export class SessionController {
  constructor(
    private readonly logins: LoginService,
    private readonly sessions: SessionService,
    private readonly view: UserView,
  ) {}

  login = async (request: Request, response: Response): Promise<void> => {
    const result = loginSchema.safeParse(request.body);
    if (!result.success) {
      response.status(422).json({ message: "Saisie invalide" });
      return;
    }
    const { token, user } = await this.logins.login(result.data.email, result.data.password);
    response.status(200).json({ token, user: this.view.render(user) });
  };

  me = (_request: Request, response: Response): void => {
    response.status(200).json(this.view.render(response.locals.user));
  };

  logout = async (_request: Request, response: Response): Promise<void> => {
    await this.sessions.close(response.locals.token);
    response.status(204).end();
  };
}
