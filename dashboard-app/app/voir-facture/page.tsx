const invoices = [
  {
    id: "FAC-2025-031",
    client: "Société Nova",
    amount: "2 450 €",
    status: "Envoyée",
    dueDate: "25/11/2025",
    issueDate: "10/11/2025",
  },
  {
    id: "FAC-2025-030",
    client: "Orange Digital",
    amount: "5 890 €",
    status: "Payée",
    dueDate: "19/11/2025",
    issueDate: "02/11/2025",
  },
  {
    id: "FAC-2025-029",
    client: "NeoConsulting",
    amount: "1 120 €",
    status: "Relance 1",
    dueDate: "12/11/2025",
    issueDate: "28/10/2025",
  },
  {
    id: "FAC-2025-028",
    client: "Alto Design",
    amount: "980 €",
    status: "Payée",
    dueDate: "03/11/2025",
    issueDate: "21/10/2025",
  },
  {
    id: "FAC-2025-027",
    client: "Groupe Horizon",
    amount: "7 320 €",
    status: "En retard",
    dueDate: "14/10/2025",
    issueDate: "30/09/2025",
  },
];

const statusStyles: Record<string, string> = {
  Payée: "bg-emerald-100 text-emerald-800",
  Envoyée: "bg-sky-100 text-sky-800",
  "Relance 1": "bg-amber-100 text-amber-800",
  "En retard": "bg-rose-100 text-rose-800",
};

export default function InvoiceListPage() {
  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-slate-900">Voir factures</h1>
        <p className="text-sm text-slate-500">
          Consultez l&apos;historique de vos factures, suivez leurs statuts et
          préparez vos relances.
        </p>
      </header>

      <section className="flex flex-col gap-4 rounded-2xl bg-white px-8 py-6 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Historique des factures
            </h2>
            <p className="text-sm text-slate-500">
              Dernières factures générées. Filtrez par statut pour planifier vos
              relances.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
            <span className="rounded-full bg-slate-100 px-3 py-1">Tout</span>
            <span className="rounded-full border border-slate-200 px-3 py-1">
              Payée
            </span>
            <span className="rounded-full border border-slate-200 px-3 py-1">
              Envoyée
            </span>
            <span className="rounded-full border border-slate-200 px-3 py-1">
              En retard
            </span>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr className="text-left font-semibold text-slate-500">
                <th className="px-4 py-3">Numéro</th>
                <th className="px-4 py-3">Client</th>
                <th className="px-4 py-3">Émise le</th>
                <th className="px-4 py-3">Échéance</th>
                <th className="px-4 py-3">Montant</th>
                <th className="px-4 py-3">Statut</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="transition hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-700">
                    {invoice.id}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{invoice.client}</td>
                  <td className="px-4 py-3 text-slate-500">
                    {invoice.issueDate}
                  </td>
                  <td className="px-4 py-3 text-slate-500">{invoice.dueDate}</td>
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {invoice.amount}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        statusStyles[invoice.status] ?? "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900">
                      Détails
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl bg-white px-6 py-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">
            Factures à relancer
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Programmez des rappels automatiques pour les factures arrivées à
            échéance.
          </p>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li>
              <span className="font-semibold text-slate-900">
                Groupe Horizon :
              </span>{" "}
              Créer une relance personnalisée avec remise.
            </li>
            <li>
              <span className="font-semibold text-slate-900">
                NeoConsulting :
              </span>{" "}
              Prévoir un appel client sous 48h.
            </li>
          </ul>
        </div>
        <div className="rounded-2xl bg-white px-6 py-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">
            Performances mensuelles
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li>
              <span className="font-semibold text-slate-900">
                Délai moyen de paiement :
              </span>{" "}
              21 jours
            </li>
            <li>
              <span className="font-semibold text-slate-900">
                Taux d&apos;acceptation :
              </span>{" "}
              94%
            </li>
            <li>
              <span className="font-semibold text-slate-900">
                Montant relancé :
              </span>{" "}
              9 280 €
            </li>
          </ul>
        </div>
        <div className="rounded-2xl bg-white px-6 py-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">
            Export &amp; conformité
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Préparez vos fichiers au format FNE pour la transmission automatique
            à l&apos;administration.
          </p>
          <button className="mt-4 w-full rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700">
            Exporter en XML FNE
          </button>
        </div>
      </section>
    </div>
  );
}
