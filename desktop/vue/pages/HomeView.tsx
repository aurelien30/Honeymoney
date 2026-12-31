import { useEffect, useState } from "react";
import type { HealthController, HealthState } from "../../controleur/HealthController";

/** Ce que la vue reçoit de l'extérieur. */
interface HomeViewProps {
  controller: HealthController;
}

/** Vue : affiche l'état et transmet les actions au contrôleur. */
export function HomeView({ controller }: HomeViewProps) {
  // Quand l'état change, React redessine l'écran.
  // Au départ, on est en chargement.
  const [state, setState] = useState<HealthState>({ kind: "loading" });

  // Premier chargement : l'état initial vaut déjà "loading".
  useEffect(() => {
    let active = true;

    void controller.load().then((result) => {
      // On ignore la réponse si l'écran a été fermé entre-temps.
      if (active) setState(result);
    });

    // Nettoyage : React l'exécute quand l'écran disparaît.
    return () => {
      active = false;
    };
  }, [controller]);

  // Action de l'utilisateur : on réaffiche le chargement, puis le résultat.
  async function refresh() {
    setState({ kind: "loading" });
    setState(await controller.load());
  }

  return (
    <main>
      <h1>HoneyMoney</h1>
      {state.kind === "loading" && <p>Connexion au serveur…</p>}
      {state.kind === "success" && <p>Serveur connecté, version {state.health.version}</p>}
      {state.kind === "unavailable" && (
        <p role="alert">Serveur indisponible. Vérifie que Docker est lancé.</p>
      )}
      <button onClick={() => void refresh()} disabled={state.kind === "loading"}>
        Réessayer
      </button>
    </main>
  );
}
