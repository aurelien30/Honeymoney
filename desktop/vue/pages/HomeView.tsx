import { useCallback, useEffect, useState } from "react";
import type { HealthController, HealthState } from "../../controleur/HealthController";

/** Vue : affiche l'état et transmet les actions au contrôleur. */
export function HomeView({ controller }: { controller: HealthController }) {
  // useState : quand l'état change, React redessine l'écran.
  const [state, setState] = useState<HealthState>({ kind: "loading" });

  const refresh = useCallback(async () => {
    setState({ kind: "loading" });
    setState(await controller.load());
  }, [controller]);

  // useEffect : premier chargement à l'ouverture de l'écran.
  useEffect(() => {
    void refresh();
  }, [refresh]);

  return (
    <main>
      <h1>HoneyMoney</h1>
      {state.kind === "loading" && <p>Connexion au serveur…</p>}
      {state.kind === "success" && <p>Serveur connecté, version {state.health.version}</p>}
      {state.kind === "unavailable" && <p role="alert">Serveur indisponible. Vérifie que Docker est lancé.</p>}
      <button onClick={() => void refresh()} disabled={state.kind === "loading"}>
        Réessayer
      </button>
    </main>
  );
}