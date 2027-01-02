import { ApiError } from "../modele/ApiClient";
import type { User } from "../modele/AuthModel";

export type AuthState =
  | { kind: "loading" }
  | { kind: "register"; error?: string }
  | { kind: "login"; error?: string }
  | { kind: "connected"; user: User }
  | { kind: "unavailable" };

/** Contrat attendu du modèle, remplaçable dans les tests. */
export interface AuthSource {
  hasAccount(): Promise<boolean>;
  register(username: string, email: string, password: string): Promise<void>;
  login(email: string, password: string): Promise<User>;
  logout(): Promise<void>;
}

/** Contrôleur : chaque action renvoie le prochain écran. */
export class AuthController {
  constructor(private readonly model: AuthSource) {}

  async start(): Promise<AuthState> {
    try {
      return { kind: (await this.model.hasAccount()) ? "login" : "register" };
    } catch {
      return { kind: "unavailable" };
    }
  }

  async register(username: string, email: string, password: string): Promise<AuthState> {
    try {
      await this.model.register(username, email, password);
    } catch (error) {
      return { kind: "register", error: this.message(error) };
    }
    // Compte créé : on connecte directement.
    return this.login(email, password);
  }

  async login(email: string, password: string): Promise<AuthState> {
    try {
      return { kind: "connected", user: await this.model.login(email, password) };
    } catch (error) {
      return { kind: "login", error: this.message(error) };
    }
  }

  async logout(): Promise<AuthState> {
    try {
      await this.model.logout();
      return { kind: "login" };
    } catch {
      return { kind: "unavailable" };
    }
  }

  private message(error: unknown): string {
    return error instanceof ApiError ? error.message : "Serveur indisponible";
  }
}
