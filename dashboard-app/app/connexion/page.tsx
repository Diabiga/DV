'use client';

import Link from "next/link";
import { FormEvent, useState } from "react";

type LoginForm = {
  email: string;
  password: string;
  remember: boolean;
};

const emptyForm: LoginForm = {
  email: "",
  password: "",
  remember: true,
};

export default function ConnexionPage() {
  const [form, setForm] = useState<LoginForm>(emptyForm);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.email || !form.password) {
      setError("Veuillez renseigner vos identifiants de connexion.");
      setMessage(null);
      return;
    }

    setError(null);
    setMessage(
      form.remember
        ? "Connexion réussie. Vous resterez connecté(e) sur cet appareil."
        : "Connexion réussie. Par sécurité, la session expirera automatiquement.",
    );
    setForm((current) => ({
      ...current,
      password: "",
    }));
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-slate-900">
          Connexion sécurisée
        </h1>
        <p className="text-sm text-slate-500">
          Accédez à votre espace DV Facturation pour gérer vos factures
          électroniques et vos paramètres utilisateurs.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 rounded-2xl bg-white px-8 py-8 shadow-sm"
      >
        <div className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          <label htmlFor="email">Adresse e-mail professionnelle</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, email: event.target.value }))
            }
            placeholder="prenom.nom@entreprise.fr"
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 shadow-inner focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
          />
        </div>

        <div className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          <label htmlFor="password">Mot de passe</label>
          <input
            id="password"
            type="password"
            value={form.password}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, password: event.target.value }))
            }
            placeholder="••••••••"
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 shadow-inner focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
          />
          <Link
            href="#"
            className="self-end text-xs font-semibold text-slate-500 transition hover:text-slate-900"
          >
            Mot de passe oublié ?
          </Link>
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={form.remember}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, remember: event.target.checked }))
            }
            className="h-4 w-4 rounded border border-slate-300 text-slate-900 focus:ring-slate-200"
          />
          Se souvenir de moi sur cet appareil
        </label>

        {error ? (
          <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </p>
        ) : null}

        {message ? (
          <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            {message}
          </p>
        ) : null}

        <button
          type="submit"
          className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Se connecter
        </button>
      </form>

      <footer className="rounded-2xl border border-slate-200 bg-white px-6 py-5 text-sm text-slate-500 shadow-sm">
        <p>
          Besoin d&apos;un accès administrateur ou d&apos;un compte supplémentaire ?
          Contactez votre responsable ou envoyez un email à{" "}
          <a
            href="mailto:support@dv-facturation.fr"
            className="font-semibold text-slate-700 transition hover:text-slate-900"
          >
            support@dv-facturation.fr
          </a>
          .
        </p>
      </footer>
    </div>
  );
}
