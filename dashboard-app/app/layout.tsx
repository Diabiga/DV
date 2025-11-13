import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const navigation = [
  { label: "Créer facture", href: "/creer-facture" },
  { label: "Voir factures", href: "/voir-facture" },
  { label: "Paramètres", href: "/parametre" },
  { label: "Connexion", href: "/connexion" },
];

const userProfile = {
  initials: "MD",
  name: "Marie Dupont",
  role: "Administratrice",
};

export const metadata: Metadata = {
  title: "DV Facturation",
  description:
    "Tableau de bord pour la gestion et la génération des factures électroniques.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-100 text-slate-900 antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
            <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
              <Link
                href="/"
                className="text-lg font-semibold text-slate-900 transition hover:text-slate-700"
              >
                DV Facturation
              </Link>
              <nav aria-label="Navigation principale">
                <ul className="flex items-center gap-6 text-sm font-medium text-slate-600">
                  {navigation.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="rounded-md px-2 py-1 transition hover:bg-slate-100 hover:text-slate-900"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                  {userProfile.initials}
                </div>
                <div className="text-sm leading-tight">
                  <p className="font-semibold text-slate-900">
                    {userProfile.name}
                  </p>
                  <p className="text-slate-500">{userProfile.role}</p>
                </div>
              </div>
            </div>
          </header>
          <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-10">
            {children}
          </main>
          <footer className="border-t border-slate-200 bg-white">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-6 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} DV Facturation. Tous droits réservés.</p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/parametre"
                  className="transition hover:text-slate-800"
                >
                  Assistance
                </Link>
                <Link href="/connexion" className="transition hover:text-slate-800">
                  Centre de sécurité
                </Link>
                <Link href="/creer-facture" className="transition hover:text-slate-800">
                  Créer une facture
                </Link>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
