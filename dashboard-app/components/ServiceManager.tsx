'use client';

import { FormEvent, useState } from "react";

type Service = {
  id: string;
  name: string;
  description: string;
  price: string;
  taxable: boolean;
};

const initialServices: Service[] = [
  {
    id: "service-1",
    name: "Audit de conformité FNE",
    description:
      "Analyse complète du flux de facturation et génération des recommandations.",
    price: "450",
    taxable: true,
  },
  {
    id: "service-2",
    name: "Support premium",
    description:
      "Accompagnement dédié pour la gestion des factures électroniques.",
    price: "120",
    taxable: false,
  },
];

const emptyService: Service = {
  id: "",
  name: "",
  description: "",
  price: "",
  taxable: true,
};

export function ServiceManager() {
  const [services, setServices] = useState<Service[]>(initialServices);
  const [form, setForm] = useState<Service>(emptyService);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name || !form.price) {
      setFeedback("Indiquez au minimum le nom du service et son tarif.");
      return;
    }

    setServices((previous) => [
      {
        ...form,
        id: `service-${Date.now()}`,
      },
      ...previous,
    ]);
    setFeedback("Service ajouté à votre catalogue.");
    setForm(emptyService);
  };

  const removeService = (id: string) => {
    setServices((previous) => previous.filter((service) => service.id !== id));
    setFeedback("Service retiré.");
  };

  return (
    <section className="flex flex-col gap-6 rounded-2xl bg-white px-8 py-8 shadow-sm">
      <header className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-slate-900">Catalogue services</h2>
        <p className="text-sm text-slate-500">
          Ajoutez des services disponibles lors de la création des factures.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="grid gap-4 lg:grid-cols-3">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700 lg:col-span-1">
          Nom du service
          <input
            value={form.name}
            onChange={(event) =>
              setForm((previous) => ({
                ...previous,
                name: event.target.value,
              }))
            }
            placeholder="Formation facturation électronique"
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 shadow-inner focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700 lg:col-span-1">
          Tarif de base (€)
          <input
            value={form.price}
            onChange={(event) =>
              setForm((previous) => ({
                ...previous,
                price: event.target.value,
              }))
            }
            placeholder="250"
            inputMode="decimal"
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 shadow-inner focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
          />
        </label>
        <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={form.taxable}
            onChange={(event) =>
              setForm((previous) => ({
                ...previous,
                taxable: event.target.checked,
              }))
            }
            className="h-4 w-4 rounded border border-slate-300 text-slate-900 focus:ring-slate-200"
          />
          TVA applicable
        </label>
        <label className="lg:col-span-3 flex flex-col gap-2 text-sm font-medium text-slate-700">
          Description
          <textarea
            value={form.description}
            onChange={(event) =>
              setForm((previous) => ({
                ...previous,
                description: event.target.value,
              }))
            }
            rows={3}
            placeholder="Informations complémentaires, livrables, conditions…"
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 shadow-inner focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
          />
        </label>

        {feedback ? (
          <p className="lg:col-span-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
            {feedback}
          </p>
        ) : null}

        <div className="lg:col-span-3 flex items-center justify-end">
          <button
            type="submit"
            className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Ajouter le service
          </button>
        </div>
      </form>

      <div className="overflow-hidden rounded-2xl border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr className="text-left font-semibold text-slate-500">
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Tarif</th>
              <th className="px-4 py-3">TVA</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {services.map((service) => (
              <tr key={service.id} className="transition hover:bg-slate-50">
                <td className="px-4 py-3">
                  <p className="font-semibold text-slate-800">{service.name}</p>
                  {service.description ? (
                    <p className="text-xs text-slate-500">{service.description}</p>
                  ) : null}
                </td>
                <td className="px-4 py-3 font-medium text-slate-900">
                  {Number(service.price).toLocaleString("fr-FR", {
                    style: "currency",
                    currency: "EUR",
                    minimumFractionDigits: 2,
                  })}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      service.taxable
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {service.taxable ? "TVA appliquée" : "Non taxable"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => removeService(service.id)}
                    className="rounded-full border border-rose-200 px-3 py-1 text-xs font-semibold text-rose-600 transition hover:border-rose-300 hover:text-rose-700"
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
            {services.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-6 text-center text-sm text-slate-500"
                >
                  Aucun service défini. Ajoutez-en un pour qu&apos;il apparaisse
                  ici.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}
