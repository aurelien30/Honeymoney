import { useEffect, useState, type SyntheticEvent } from "react";
import type { AuthController, AuthState } from "../../controleur/AuthController";
import type { CategoryController } from "../../controleur/CategoryController";
import type { HealthController } from "../../controleur/HealthController";
import { CategoriesView } from "./CategoriesView";
import { HomeView } from "./HomeView";

interface Props {
  auth: AuthController;
  health: HealthController;
  categories: CategoryController;
}

/** Vue principale : choisit l'écran selon l'état. */
export function AppView({ auth, health, categories }: Props) {
  const [state, setState] = useState<AuthState>({ kind: "loading" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void auth.start().then(setState);
  }, [auth]);

  // Bloque les boutons pendant une action, pour éviter les doubles envois.
  async function run(action: () => Promise<AuthState>) {
    setBusy(true);
    setState(await action());
    setBusy(false);
  }

  function submit(event: SyntheticEvent<HTMLFormElement>) {
    // Empêche le rechargement de la page.
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "");

    void run(() =>
      state.kind === "register"
        ? auth.register(text("username"), text("email"), text("password"))
        : auth.login(text("email"), text("password")),
    );
  }

  if (state.kind === "loading") return <p>Chargement…</p>;

  if (state.kind === "unavailable") {
    return (
      <main>
        <p role="alert">Serveur indisponible. Vérifie que Docker est lancé.</p>
        <button onClick={() => void run(() => auth.start())} disabled={busy}>
          Réessayer
        </button>
      </main>
    );
  }

  if (state.kind === "connected") {
    return (
      <>
        <HomeView controller={health} />
        <CategoriesView controller={categories} />
        <p>Connecté : {state.user.username}</p>
        <button onClick={() => void run(() => auth.logout())} disabled={busy}>
          Se déconnecter
        </button>
      </>
    );
  }

  const isRegister = state.kind === "register";
  return (
    <main>
      <h1>{isRegister ? "Créer ton compte" : "Connexion"}</h1>
      {/* key : un formulaire neuf quand on change d'écran */}
      <form key={state.kind} onSubmit={submit}>
        {isRegister && (
          <label>
            Nom
            <input name="username" required minLength={2} />
          </label>
        )}
        <label>
          E-mail
          <input name="email" type="email" required />
        </label>
        <label>
          Mot de passe
          <input name="password" type="password" required minLength={isRegister ? 12 : 1} />
        </label>
        {state.error && <p role="alert">{state.error}</p>}
        <button disabled={busy}>{isRegister ? "Créer le compte" : "Se connecter"}</button>
      </form>
    </main>
  );
}
