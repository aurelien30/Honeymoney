/** Forme de la réponse envoyée par le backend. */
export interface Health {
  application: string;
  version: string;
  status: string;
}

/** Modèle : va chercher les données. Il ignore tout de l'affichage. */
export class HealthModel {
  private readonly url = "http://127.0.0.1:3000/api/v1/health";

  async fetchHealth(): Promise<Health> {
    // Abandon après 3 secondes pour ne pas attendre indéfiniment.
    const response = await fetch(this.url, { signal: AbortSignal.timeout(3000) });
    // fetch ne signale pas seul les erreurs HTTP (404, 500).
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
    return (await response.json()) as Health;
  }
}
