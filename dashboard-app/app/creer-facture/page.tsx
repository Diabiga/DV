'use client';

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";

type InvoiceForm = {
  client: string;
  reference: string;
  service: string;
  amount: string;
  taxRate: string;
  dueDate: string;
  description: string;
};

const emptyInvoice: InvoiceForm = {
  client: "",
  reference: "",
  service: "",
  amount: "",
  taxRate: "18",
  dueDate: "",
  description: "",
};

const formatCurrency = (value: number) =>
  value.toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  });

export default function CreateInvoicePage() {
  const [form, setForm] = useState<InvoiceForm>(emptyInvoice);
  const [preview, setPreview] = useState<InvoiceForm | null>(null);
  const [error, setError] = useState<string | null>(null);

  const totals = useMemo(() => {
    const base = Number(form.amount.replace(/\s/g, "").replace(",", "."));
    const rate = Number(form.taxRate);
    const baseAmount = Number.isFinite(base) ? base : 0;
    const taxAmount =
      Number.isFinite(base) && Number.isFinite(rate)
        ? (baseAmount * rate) / 100
        : 0;
    const total = baseAmount + taxAmount;

    return {
      baseAmount,
      taxAmount,
      total,
    };
  }, [form.amount, form.taxRate]);

  const handleChange = (
    field: keyof InvoiceForm,
    value: InvoiceForm[keyof InvoiceForm],
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.client || !form.reference || !form.amount || !form.dueDate) {
      setError(
        "Merci de renseigner au minimum le client, la référence, le montant et l'échéance.",
      );
      return;
    }
    setError(null);
    setPreview(form);
    setForm((current) => ({
      ...emptyInvoice,
      taxRate: current.taxRate,
    }));
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-slate-900">Créer facture</h1>
        <p className="text-sm text-slate-500">
          Complétez les informations suivantes pour générer une nouvelle facture.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 flex flex-col gap-6 rounded-2xl bg-white px-8 py-8 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Informations principales
            </h2>
            <Link
              href="/voir-facture"
              className="text-sm font-semibold text-slate-600 transition hover:text-slate-900"
            >
              Historique des factures
            </Link>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              Client
              <input
                value={form.client}
                onChange={(event) => handleChange("client", event.target.value)}
                placeholder="Entreprise Dupont"
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 shadow-inner focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              Référence de facture
              <input
                value={form.reference}
                onChange={(event) =>
                  handleChange("reference", event.target.value)
                }
                placeholder="FAC-2025-034"
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 shadow-inner focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              Service ou produit
              <input
                value={form.service}
                onChange={(event) => handleChange("service", event.target.value)}
                placeholder="Audit de conformité"
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 shadow-inner focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              Montant HT (€)
              <input
                value={form.amount}
                onChange={(event) => handleChange("amount", event.target.value)}
                placeholder="1200"
                inputMode="decimal"
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 shadow-inner focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              Taux de TVA (%)
              <input
                value={form.taxRate}
                onChange={(event) =>
                  handleChange("taxRate", event.target.value)
                }
                placeholder="18"
                inputMode="numeric"
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 shadow-inner focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              Date d&apos;échéance
              <input
                type="date"
                value={form.dueDate}
                onChange={(event) =>
                  handleChange("dueDate", event.target.value)
                }
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 shadow-inner focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
              />
            </label>
          </div>

          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Conditions et description
            <textarea
              value={form.description}
              onChange={(event) =>
                handleChange("description", event.target.value)
              }
              rows={4}
              placeholder="Détails de la prestation, conditions de paiement, pénalités de retard…"
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 shadow-inner focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
            />
          </label>

          {error ? (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-sm text-slate-500">
              Les informations peuvent être modifiées avant l&apos;envoi final.
            </span>
            <button
              type="submit"
              className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Enregistrer le brouillon
            </button>
          </div>
        </form>

        <aside className="flex flex-col gap-5 rounded-2xl bg-white px-7 py-8 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Résumé en temps réel
          </h2>
          <div className="space-y-4 rounded-2xl border border-slate-200 px-5 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Montant HT</span>
              <span className="font-semibold text-slate-800">
                {formatCurrency(totals.baseAmount)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">TVA ({form.taxRate || 0}%)</span>
              <span className="font-semibold text-slate-800">
                {formatCurrency(totals.taxAmount)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Total TTC</span>
              <span className="text-lg font-semibold text-slate-900">
                {formatCurrency(totals.total)}
              </span>
            </div>
          </div>

          {preview ? (
            <div className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-5">
              <h3 className="text-sm font-semibold text-emerald-800">
                Brouillon sauvegardé
              </h3>
              <ul className="space-y-2 text-sm text-emerald-900">
                <li>
                  <span className="font-semibold">Client :</span>{" "}
                  {preview.client}
                </li>
                <li>
                  <span className="font-semibold">Référence :</span>{" "}
                  {preview.reference}
                </li>
                <li>
                  <span className="font-semibold">Échéance :</span>{" "}
                  {new Date(preview.dueDate).toLocaleDateString("fr-FR")}
                </li>
                <li>
                  <span className="font-semibold">Montant TTC :</span>{" "}
                  {formatCurrency(
                    (Number(preview.amount) || 0) *
                      (1 + Number(preview.taxRate) / 100),
                  )}
                </li>
              </ul>
              {preview.description ? (
                <p className="rounded-xl bg-white px-4 py-3 text-sm text-emerald-900 shadow-inner">
                  {preview.description}
                </p>
              ) : null}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-slate-200 px-5 py-6 text-sm text-slate-500">
              Soumettez le formulaire pour générer un premier brouillon et
              l&apos;envoyer par la suite via votre espace facturation.
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
