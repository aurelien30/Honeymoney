import type { ApplicationModel } from "../modele/ApplicationModel.js";

/** Vue : met en forme la réponse JSON. */
export class HealthView {
  render(model: ApplicationModel, databaseReady: boolean) {
    return {
      application: model.getName(),
      version: model.getVersion(),
      status: databaseReady ? "ok" : "degraded",
      database: databaseReady ? "connected" : "unavailable",
    };
  }
}
