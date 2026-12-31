import { createRoot } from "react-dom/client";
import { HealthController } from "../controleur/HealthController";
import { HealthModel } from "../modele/HealthModel";
import { HomeView } from "./pages/HomeView";
import "./styles/app.css";

// Point d'assemblage : les objets sont créés une seule fois, ici.
const controller = new HealthController(new HealthModel());

createRoot(document.getElementById("root")!).render(<HomeView controller={controller} />);
