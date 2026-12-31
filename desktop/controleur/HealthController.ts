import type { Health } from "../modele/HealthModel";

/** Les seuls états possibles de l'écran. */
export type HealthState =
  { kind: "loading" } | { kind: "success"; health: Health } | { kind: "unavailable" };

/** Contrat : tout objet capable de fournir l'état du serveur convient. */
export interface HealthSource {
  fetchHealth(): Promise<Health>;
}

/** Contrôleur : transforme le résultat du modèle en état affichable. */
export class HealthController {
  constructor(private readonly model: HealthSource) {}

  async load(): Promise<HealthState> {
    try {
      return { kind: "success", health: await this.model.fetchHealth() };
    } catch (error) {
      // Détail pour le développeur ; l'utilisateur aura un message clair.
      console.error(error);
      return { kind: "unavailable" };
    }
  }
}
