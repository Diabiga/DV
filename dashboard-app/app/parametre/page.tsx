import { ServiceManager } from "@/components/ServiceManager";
import { UserManager } from "@/components/UserManager";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-slate-900">Paramètres</h1>
        <p className="text-sm text-slate-500">
          Gérez la configuration des utilisateurs, les services proposés et les
          règles de facturation pour votre organisation.
        </p>
      </header>

      <UserManager />
      <ServiceManager />

      <section className="rounded-2xl border border-slate-200 bg-white px-8 py-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Conformité &amp; sécurité
        </h2>
        <p className="mt-3 text-sm text-slate-500">
          Les accès sont régis par la plateforme FNE. Assurez-vous que chaque
          utilisateur actif dispose d&apos;un certificat valide pour signer les
          factures électroniques et que les services ajoutés respectent les
          nomenclatures en vigueur. Consultez la documentation officielle pour
          synchroniser automatiquement vos paramètres.
        </p>
      </section>
    </div>
  );
}
