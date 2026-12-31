import { describe, expect, it, vi } from "vitest";
import { HealthController } from "../../desktop/controleur/HealthController";

describe("HealthController", () => {
  it("renvoie success quand le serveur répond", async () => {
    // Préparer : un faux modèle, sans réseau ni Docker.
    const health = { application: "HoneyMoney", version: "1.0.0", status: "ok" };
    const controller = new HealthController({ fetchHealth: async () => health });

    // Agir puis vérifier.
    expect(await controller.load()).toEqual({ kind: "success", health });
  });

  it("renvoie unavailable quand le serveur échoue", async () => {
    // L'erreur est voulue : on évite de l'afficher dans le terminal.
    vi.spyOn(console, "error").mockImplementation(() => {});
    const controller = new HealthController({
      fetchHealth: async () => {
        throw new Error("panne");
      },
    });

    expect(await controller.load()).toEqual({ kind: "unavailable" });
  });
});
