import { createRoot } from "react-dom/client";
import { AuthController } from "../controleur/AuthController";
import { HealthController } from "../controleur/HealthController";
import { AuthModel } from "../modele/AuthModel";
import { HealthModel } from "../modele/HealthModel";
import { AppView } from "./pages/AppView";
import "./styles/app.css";

// Assemblage des objets, une seule fois.
const health = new HealthController(new HealthModel());
const auth = new AuthController(new AuthModel());

createRoot(document.getElementById("root")!).render(<AppView auth={auth} health={health} />);
