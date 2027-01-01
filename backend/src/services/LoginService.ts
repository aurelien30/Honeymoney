import argon2 from "argon2";
import { AppError } from "./AppError.js";
import type { PublicUser } from "./AuthService.js";
import type { SessionService } from "./SessionService.js";

export interface CredentialStore {
  findByEmail(email: string): Promise<(PublicUser & { passwordHash: string }) | null>;
}

/** Service : vérifie les identifiants puis ouvre une session. */
export class LoginService {
  // Faux hachage : le temps de réponse ne révèle pas si l'adresse existe.
  private readonly dummyHash = argon2.hash("mot-de-passe-inexistant");

  constructor(
    private readonly users: CredentialStore,
    private readonly sessions: SessionService,
  ) {}

  async login(email: string, password: string): Promise<{ token: string; user: PublicUser }> {
    const user = await this.users.findByEmail(email);
    const valid = await argon2.verify(user?.passwordHash ?? (await this.dummyHash), password);

    // Même message dans les deux cas, pour ne rien apprendre à un attaquant.
    if (!user || !valid) throw new AppError(401, "Identifiants incorrects");

    const publicUser: PublicUser = { id: user.id, username: user.username, email: user.email };
    return { token: await this.sessions.open(user.id), user: publicUser };
  }
}
