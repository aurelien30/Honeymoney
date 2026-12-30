import type { Health, HealthModel } from "../modele/HealthModel";

/** Les seuls états possibles de l'écran. */
export type HealthState =
  | { kind: "loading" }
  | { kind: "success"; health: Health }
  | { kind: "unavailable" };

/** Contrôleur : transforme le résultat du modèle en état affichable. */
export class HealthController {
  constructor(private readonly model: HealthModel) {}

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