## DV Facturation — Tableau de bord Next.js

Application Next.js (App Router) proposant un tableau de bord complet pour la
gestion de la facturation électronique, incluant un espace de configuration
utilisateurs, un catalogue de services et un formulaire de connexion.

## Démarrage rapide

```bash
npm install
npm run dev
# http://localhost:3000
```

## Fonctionnalités principales

- **Tableau de bord** : cartes synthétiques (brouillons, envoyées, paiements,
  relances) et aperçu des dernières factures.
- **Navigation persistante** : en-tête avec accès rapide à `Créer facture`,
  `Voir factures`, `Paramètres`, `Connexion` et affichage du profil utilisateur.
- **Créer une facture** : formulaire interactif avec calcul automatique du
  montant TTC et aperçu du brouillon généré.
- **Voir les factures** : tableau listant les factures récentes avec statuts et
  actions immédiates.
- **Paramètres** :
  - *Configuration utilisateurs* : CRUD complet, activation/désactivation,
    filtrage par statut.
  - *Catalogue services* : ajout de services avec tarif, description et TVA.
- **Connexion** : formulaire sécurisé avec validation instantanée.

## Structure

- `app/` : routes `page.tsx`, `creer-facture`, `voir-facture`, `parametre`,
  `connexion`.
- `components/` : gestionnaires d'utilisateurs et de services, réutilisables.
- `app/layout.tsx` : gabarit global (header + footer) et métadonnées.

## Technologies

- Next.js 16 (App Router, React 19)
- Tailwind CSS v4 (via `@tailwindcss/postcss`)
- TypeScript strict

## Pour aller plus loin

- Brancher les formulaires (factures, connexion, paramètres) sur vos APIs
  internes.
- Remplacer les jeux de données simulés par vos données en base.
- Renforcer la sécurité (authentification, autorisations, audit logs).
