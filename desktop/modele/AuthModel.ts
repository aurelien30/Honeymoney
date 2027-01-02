import type { ApiClient } from "./ApiClient";

export interface User {
  username: string;
  email: string;
}

/** Modèle des comptes. */
export class AuthModel {
  constructor(private readonly api: ApiClient) {}

  async hasAccount(): Promise<boolean> {
    return (await this.api.send<{ hasAccount: boolean }>("GET", "/auth/status")).hasAccount;
  }

  async register(username: string, email: string, password: string): Promise<void> {
    await this.api.send("POST", "/auth/register", { username, email, password });
  }

  async login(email: string, password: string): Promise<User> {
    const data = await this.api.send<{ token: string; user: User }>("POST", "/auth/login", {
      email,
      password,
    });
    this.api.setToken(data.token);
    return data.user;
  }

  async logout(): Promise<void> {
    await this.api.send("POST", "/auth/logout", {});
    this.api.setToken("");
  }
}
