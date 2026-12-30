import { ApplicationModel } from "../modele/ApplicationModel.js";

export class HealthView {
  render(model: ApplicationModel) {
    return { application: model.getName(), version: model.getVersion(), status: "ok" };
  }
}
