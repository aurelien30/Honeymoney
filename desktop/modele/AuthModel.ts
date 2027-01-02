export interface User {
  username: string;
  email: string;
}

/** Erreur dont le message peut être affiché. */
export class ApiError extends Error {}

/** Modèle : dialogue avec l'API et garde le jeton. */
export class AuthModel {
  private readonly api = "http://127.0.0.1:3000/api/v1";
  // En mémoire seulement : fermer l'application déconnecte.
  private token = "";

  async hasAccount(): Promise<boolean> {
    return (await this.request("/auth/status")).hasAccount;
  }

  async register(username: string, email: string, password: string): Promise<void> {
    await this.request("/auth/register", { username, email, password });
  }

  async login(email: string, password: string): Promise<User> {
    const data = await this.request("/auth/login", { email, password });
    this.token = data.token;
    return data.user;
  }

  async logout(): Promise<void> {
    await this.request("/auth/logout", {});
    this.token = "";
  }

  // Avec un corps : POST. Sans corps : GET.
  private async request(path: string, body?: object) {
    const response = await fetch(this.api + path, {
      method: body ? "POST" : "GET",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${this.token}` },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(5000),
    });
    // 204 : réussite sans contenu.
    if (response.status === 204) return {};

    const data = await response.json();
    if (!response.ok) {
      const details = data.errors?.map((e: { message: string }) => e.message).join(", ");
      throw new ApiError(data.message ?? details ?? "Demande refusée");
    }
    return data;
  }
}
