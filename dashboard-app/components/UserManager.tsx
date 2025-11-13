'use client';

import { FormEvent, useMemo, useState } from "react";

type User = {
  id: string;
  fullName: string;
  email: string;
  role: "Administrateur" | "Comptable" | "Collaborateur";
  active: boolean;
};

type UserForm = Omit<User, "id">;

const initialUsers: User[] = [
  {
    id: "user-1",
    fullName: "Marie Dupont",
    email: "marie.dupont@dv-facturation.fr",
    role: "Administrateur",
    active: true,
  },
  {
    id: "user-2",
    fullName: "Sami Bensaïd",
    email: "sami.bensaid@dv-facturation.fr",
    role: "Comptable",
    active: true,
  },
  {
    id: "user-3",
    fullName: "Inès Koffi",
    email: "ines.koffi@dv-facturation.fr",
    role: "Collaborateur",
    active: false,
  },
];

const defaultForm: UserForm = {
  fullName: "",
  email: "",
  role: "Collaborateur",
  active: true,
};

const statusClasses: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-800",
  inactive: "bg-slate-200 text-slate-600",
};

export function UserManager() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [form, setForm] = useState<UserForm>(defaultForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");

  const filteredUsers = useMemo(() => {
    if (filter === "active") {
      return users.filter((user) => user.active);
    }
    if (filter === "inactive") {
      return users.filter((user) => !user.active);
    }
    return users;
  }, [filter, users]);

  const activeCount = useMemo(
    () => users.filter((user) => user.active).length,
    [users],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.fullName || !form.email) {
      setFeedback("Merci de renseigner au minimum le nom complet et l'email.");
      return;
    }

    if (editingId) {
      setUsers((previous) =>
        previous.map((user) =>
          user.id === editingId
            ? {
                ...user,
                ...form,
              }
            : user,
        ),
      );
      setFeedback("Profil utilisateur mis à jour.");
    } else {
      const newUser: User = {
        id: `user-${Date.now()}`,
        ...form,
      };
      setUsers((previous) => [newUser, ...previous]);
      setFeedback("Nouvel utilisateur ajouté.");
    }

    setForm(defaultForm);
    setEditingId(null);
  };

  const startEdit = (user: User) => {
    setForm({
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      active: user.active,
    });
    setEditingId(user.id);
    setFeedback(null);
  };

  const toggleActive = (id: string) => {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === id
          ? {
              ...user,
              active: !user.active,
            }
          : user,
      ),
    );
    setFeedback("Statut utilisateur mis à jour.");
  };

  const removeUser = (id: string) => {
    setUsers((previous) => previous.filter((user) => user.id !== id));
    setFeedback("Utilisateur supprimé.");
    if (editingId === id) {
      setForm(defaultForm);
      setEditingId(null);
    }
  };

  const resetForm = () => {
    setForm(defaultForm);
    setEditingId(null);
    setFeedback(null);
  };

  return (
    <section className="flex flex-col gap-6 rounded-2xl bg-white px-8 py-8 shadow-sm">
      <header className="flex flex-col gap-2">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Configuration des utilisateurs
            </h2>
            <p className="text-sm text-slate-500">
              Créez, mettez à jour et gérez les accès à la plateforme de
              facturation.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1 text-xs font-semibold text-slate-700">
            {activeCount} actif(s) / {users.length} total
          </div>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              {editingId ? "Modifier l'utilisateur" : "Nouvel utilisateur"}
            </h3>
            {editingId ? (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-slate-500 transition hover:text-slate-900"
              >
                Annuler
              </button>
            ) : null}
          </div>

          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Nom complet
            <input
              value={form.fullName}
              onChange={(event) =>
                setForm((previous) => ({
                  ...previous,
                  fullName: event.target.value,
                }))
              }
              placeholder="Prénom Nom"
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 shadow-inner focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            E-mail professionnel
            <input
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm((previous) => ({
                  ...previous,
                  email: event.target.value,
                }))
              }
              placeholder="prenom.nom@entreprise.fr"
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 shadow-inner focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              Rôle
              <select
                value={form.role}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    role: event.target.value as User["role"],
                  }))
                }
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
              >
                <option value="Administrateur">Administrateur</option>
                <option value="Comptable">Comptable</option>
                <option value="Collaborateur">Collaborateur</option>
              </select>
            </label>

            <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    active: event.target.checked,
                  }))
                }
                className="h-4 w-4 rounded border border-slate-300 text-slate-900 focus:ring-slate-200"
              />
              Activer l&apos;accès
            </label>
          </div>

          {feedback ? (
            <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              {feedback}
            </p>
          ) : null}

          <button
            type="submit"
            className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            {editingId ? "Mettre à jour" : "Créer le profil"}
          </button>
        </form>

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`rounded-full px-3 py-1 transition ${
                filter === "all"
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              Tous
            </button>
            <button
              type="button"
              onClick={() => setFilter("active")}
              className={`rounded-full px-3 py-1 transition ${
                filter === "active"
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              Actifs
            </button>
            <button
              type="button"
              onClick={() => setFilter("inactive")}
              className={`rounded-full px-3 py-1 transition ${
                filter === "inactive"
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              Inactifs
            </button>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr className="text-left font-semibold text-slate-500">
                  <th className="px-4 py-3">Utilisateur</th>
                  <th className="px-4 py-3">Rôle</th>
                  <th className="px-4 py-3">Statut</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="transition hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-800">
                        {user.fullName}
                      </p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{user.role}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          statusClasses[user.active ? "active" : "inactive"]
                        }`}
                      >
                        {user.active ? "Activé" : "Désactivé"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => toggleActive(user.id)}
                          className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
                        >
                          {user.active ? "Désactiver" : "Activer"}
                        </button>
                        <button
                          type="button"
                          onClick={() => startEdit(user)}
                          className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
                        >
                          Modifier
                        </button>
                        <button
                          type="button"
                          onClick={() => removeUser(user.id)}
                          className="rounded-full border border-rose-200 px-3 py-1 text-xs font-semibold text-rose-600 transition hover:border-rose-300 hover:text-rose-700"
                        >
                          Supprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-6 text-center text-sm text-slate-500"
                    >
                      Aucun utilisateur ne correspond à ce filtre.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
