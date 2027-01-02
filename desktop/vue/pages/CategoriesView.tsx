import { useEffect, useState, type SyntheticEvent } from "react";
import type { CategoryController, CategoryState } from "../../controleur/CategoryController";
import type { Category } from "../../modele/CategoryModel";

// Valeurs acceptées par le serveur, avec leur libellé.
const icons: Record<string, string> = {
  wallet: "Portefeuille",
  home: "Logement",
  food: "Alimentation",
  transport: "Transport",
  health: "Santé",
  leisure: "Loisirs",
  other: "Autre",
};

export function CategoriesView({ controller }: { controller: CategoryController }) {
  const [state, setState] = useState<CategoryState>({ kind: "loading" });
  const [editing, setEditing] = useState<Category>();
  const [deleting, setDeleting] = useState<string>();
  const [busy, setBusy] = useState(false);
  // Change après un succès pour vider le formulaire.
  const [version, setVersion] = useState(0);

  useEffect(() => {
    void controller.load().then(setState);
  }, [controller]);

  async function run(action: () => Promise<CategoryState>) {
    setBusy(true);
    const next = await action();
    setState(next);
    setBusy(false);
    // En cas d'erreur, la saisie est conservée.
    if (next.kind === "ready" && !next.error) {
      setEditing(undefined);
      setDeleting(undefined);
      setVersion((value) => value + 1);
    }
  }

  function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "");
    const type = editing?.type ?? (text("type") as Category["type"]);

    void run(() =>
      controller.save(editing?.id, {
        name: text("name"),
        type,
        color: text("color"),
        icon: text("icon"),
      }),
    );
  }

  if (state.kind === "loading") return <p>Chargement des catégories…</p>;

  if (state.kind === "unavailable") {
    return (
      <section>
        <p role="alert">Impossible de charger les catégories.</p>
        <button onClick={() => void run(() => controller.load())} disabled={busy}>
          Réessayer
        </button>
      </section>
    );
  }

  return (
    <section>
      <h2>Catégories</h2>
      {state.message && <p role="status">{state.message}</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.categories.length === 0 && <p>Aucune catégorie. Crée la première ci-dessous.</p>}

      <ul>
        {state.categories.map((category) => (
          <li key={category.id}>
            <span className="swatch" style={{ background: category.color }} />
            {category.name} ({category.type === "INCOME" ? "revenu" : "dépense"},{" "}
            {icons[category.icon] ?? icons.other})
            <button onClick={() => setEditing(category)}>Modifier</button>
            {/* Deux clics pour supprimer : évite les erreurs. */}
            {deleting === category.id ? (
              <>
                <button
                  disabled={busy}
                  onClick={() => void run(() => controller.remove(category.id))}
                >
                  Confirmer la suppression
                </button>
                <button onClick={() => setDeleting(undefined)}>Annuler</button>
              </>
            ) : (
              <button onClick={() => setDeleting(category.id)}>Supprimer</button>
            )}
          </li>
        ))}
      </ul>

      <h3>{editing ? "Modifier la catégorie" : "Nouvelle catégorie"}</h3>
      <form key={`${editing?.id ?? "new"}-${version}`} onSubmit={submit}>
        <label>
          Nom
          <input name="name" required maxLength={50} defaultValue={editing?.name} />
        </label>
        <label>
          Type
          <select name="type" defaultValue={editing?.type ?? "EXPENSE"} disabled={Boolean(editing)}>
            <option value="EXPENSE">Dépense</option>
            <option value="INCOME">Revenu</option>
          </select>
        </label>
        <label>
          Couleur
          <input name="color" type="color" defaultValue={editing?.color ?? "#e7b82e"} />
        </label>
        <label>
          Icône
          <select name="icon" defaultValue={editing?.icon ?? "other"}>
            {Object.entries(icons).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <button disabled={busy}>Enregistrer</button>
        {editing && (
          <button type="button" onClick={() => setEditing(undefined)}>
            Annuler
          </button>
        )}
      </form>
    </section>
  );
}
