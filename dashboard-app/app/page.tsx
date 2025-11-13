import Link from "next/link";

export default function Home() {
  const stats = [
    {
      label: "Factures brouillons",
      value: 8,
      delta: "+2 cette semaine",
    },
    {
      label: "Factures envoyées",
      value: 27,
      delta: "+5% vs. mois dernier",
    },
    {
      label: "Montant encaissé",
      value: "42 500 €",
      delta: "92% des objectifs",
    },
    {
      label: "Paiements en retard",
      value: 3,
      delta: "4 930 € à relancer",
    },
  ];

  const recentInvoices = [
    {
      id: "FAC-2025-031",
      client: "Société Nova",
      amount: "2 450 €",
      status: "Envoyée",
      dueDate: "25 nov. 2025",
    },
    {
      id: "FAC-2025-030",
      client: "Orange Digital",
      amount: "5 890 €",
      status: "Payée",
      dueDate: "19 nov. 2025",
    },
    {
      id: "FAC-2025-029",
      client: "NeoConsulting",
      amount: "1 120 €",
      status: "Relance 1",
      dueDate: "12 nov. 2025",
    },
    {
      id: "FAC-2025-028",
      client: "Alto Design",
      amount: "980 €",
      status: "Payée",
      dueDate: "03 nov. 2025",
    },
  ];

  const reminders = [
    {
      title: "Relancer Société Nova",
      description: "Paiement en retard de 7 jours",
      type: "warning",
    },
    {
      title: "Envoyer devis suivi",
      description: "Basé sur la facture brouillon FAC-2025-033",
      type: "info",
    },
    {
      title: "Valider nouveau service",
      description: "Service « Audit conformité » en attente d'activation",
      type: "success",
    },
  ];

  return (
    <div className="space-y-10">
      <section className="flex flex-col gap-6 rounded-2xl bg-white px-8 py-10 shadow-sm">
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-semibold text-slate-900">
            Tableau de bord
          </h1>
          <p className="text-sm text-slate-500">
            Suivez vos factures, vos paiements et vos services en un coup d’œil.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="flex flex-col gap-3 rounded-xl border border-slate-200 px-5 py-4 transition hover:border-slate-300 hover:shadow-sm"
            >
              <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {stat.label}
              </span>
              <span className="text-2xl font-semibold text-slate-900">
                {stat.value}
              </span>
              <span className="text-xs text-slate-500">{stat.delta}</span>
            </article>
          ))}
        </div>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm text-slate-500">
            Actions rapides sur les factures et les clients.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/creer-facture"
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Créer une facture
            </Link>
            <Link
              href="/voir-facture"
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
            >
              Voir les factures
            </Link>
            <Link
              href="/parametre"
              className="rounded-full border border-transparent bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-white"
            >
              Gérer les paramètres
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="flex flex-col gap-4 rounded-2xl bg-white px-8 py-6 shadow-sm">
            <header className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Factures récentes
                </h2>
                <p className="text-sm text-slate-500">
                  Les quatre dernières factures générées ou mises à jour.
                </p>
              </div>
              <Link
                href="/voir-facture"
                className="text-sm font-semibold text-slate-600 transition hover:text-slate-900"
              >
                Tout voir
              </Link>
            </header>
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50">
                  <tr className="text-left font-semibold text-slate-500">
                    <th className="px-4 py-3">Facture</th>
                    <th className="px-4 py-3">Client</th>
                    <th className="px-4 py-3">Montant</th>
                    <th className="px-4 py-3">Statut</th>
                    <th className="px-4 py-3">Échéance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {recentInvoices.map((invoice) => (
                    <tr key={invoice.id} className="transition hover:bg-slate-50">
                      <td className="px-4 py-3 font-semibold text-slate-700">
                        {invoice.id}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {invoice.client}
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-900">
                        {invoice.amount}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                          {invoice.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-500">
                        {invoice.dueDate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-2">
          <div className="rounded-2xl bg-white px-7 py-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Rappels d&apos;action
            </h2>
            <p className="mb-4 text-sm text-slate-500">
              Gardez le contrôle de vos actions prioritaires.
            </p>
            <ul className="space-y-4">
              {reminders.map((reminder) => (
                <li
                  key={reminder.title}
                  className="rounded-xl border border-slate-200 px-4 py-3"
                >
                  <p className="text-sm font-semibold text-slate-800">
                    {reminder.title}
                  </p>
                  <p className="text-xs text-slate-500">{reminder.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white px-7 py-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Astuce du jour
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              Automatisez vos relances grâce aux scénarios personnalisés disponibles
              dans l&apos;onglet Paramètres. Définissez vos délais de relance, les
              modèles d&apos;emails et les destinataires par défaut pour gagner du
              temps.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
