/** Erreur dont le message peut être affiché. */
export class ApiError extends Error {}

/** Seul objet qui parle à l'API et détient le jeton. */
export class ApiClient {
  private readonly url = "http://127.0.0.1:3000/api/v1";
  // En mémoire seulement : fermer l'application déconnecte.
  private token = "";

  setToken(token: string): void {
    this.token = token;
  }

  async send<T>(
    method: "GET" | "POST" | "PATCH" | "DELETE",
    path: string,
    body?: object,
  ): Promise<T> {
    const response = await fetch(this.url + path, {
      method,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${this.token}` },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(5000),
    });
    // 204 : réussite sans contenu.
    if (response.status === 204) return undefined as T;

    const data = await response.json();
    if (!response.ok) {
      const details = data.errors?.map((e: { message: string }) => e.message).join(", ");
      throw new ApiError(data.message ?? details ?? "Demande refusée");
    }
    return data as T;
  }
}
