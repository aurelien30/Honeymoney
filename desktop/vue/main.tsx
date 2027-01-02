import { createRoot } from "react-dom/client";
import { AuthController } from "../controleur/AuthController";
import { CategoryController } from "../controleur/CategoryController";
import { HealthController } from "../controleur/HealthController";
import { ApiClient } from "../modele/ApiClient";
import { CategoryModel } from "../modele/CategoryModel";
import { AuthModel } from "../modele/AuthModel";
import { HealthModel } from "../modele/HealthModel";
import { AppView } from "./pages/AppView";
import "./styles/app.css";

// Assemblage des objets, une seule fois.
const health = new HealthController(new HealthModel());
const api = new ApiClient();
const auth = new AuthController(new AuthModel(api));
const categories = new CategoryController(new CategoryModel(api));

createRoot(document.getElementById("root")!).render(
  <AppView auth={auth} health={health} categories={categories} />,
);
