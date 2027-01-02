import argon2 from "argon2";
import type { RegisterInput } from "../validators/AuthValidator.js";
import { AppError } from "./AppError.js";

export interface PublicUser {
  id: string;
  username: string;
  email: string;
}

/** Contrat attendu du modèle : permet d'en utiliser un faux dans les tests. */
export interface UserStore {
  count(): Promise<number>;
  create(data: { username: string; email: string; passwordHash: string }): Promise<PublicUser>;
}

/** Service : règles métier des comptes. */
export class AuthService {
  constructor(private readonly users: UserStore) {}

  async hasAccount(): Promise<boolean> {
    return (await this.users.count()) > 0;
  }

  async register({ username, email, password }: RegisterInput): Promise<PublicUser> {
    // La V1 est individuelle : un seul compte.
    if ((await this.users.count()) > 0) throw new AppError(409, "Un compte existe déjà");

    // argon2 utilise Argon2id par défaut et ajoute un "sel" aléatoire.
    const passwordHash = await argon2.hash(password);
    return this.users.create({ username, email, passwordHash });
  }
}
