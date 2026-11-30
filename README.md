# Basic IT

Salle de sport et coaching · 20 salariés · Projet : création du site web de l'entreprise

---

## Le problème

Basic IT n'a aujourd'hui **aucun site web**. Toute la réservation passe par le téléphone ou l'accueil.

| Symptôme | Mesure |
|---|---|
| Réservation impossible en ligne | 0 réservation web |
| Clients perdus chaque semaine | **50 / semaine** (≈ 217 / mois, ≈ 2 600 / an) |
| Appels manqués à l'accueil | ≈ 20 / jour |
| Image de marque | En retard sur les salles concurrentes digitalisées |

## Le projet

Créer le site web de Basic IT : vitrine, réservation en ligne, paiement et back-office pour les 20 salariés.

**100 % web — pas d'application mobile.** Le site est responsive et consultable depuis n'importe quel navigateur.

| Élément | Valeur |
|---|---|
| Budget | **20 000 € maximum** |
| Début | lundi **4 janvier 2027** |
| Fin | vendredi **26 mars 2027** (12 semaines) |
| Équipe projet | **4 personnes** en interne |
| Périmètre | MVP figé en semaine 3, le reste en phase 2 |

### Pitch en une phrase

> « Pour les sportifs qui ne pouvaient réserver qu'au téléphone, Basic IT est le site de réservation en ligne qui capte 50 clients par semaine, contrairement au standard saturé. »

## Documentation projet

| Document | Contenu |
|---|---|
| [Note de cadrage](docs/01-note-de-cadrage.md) | Contexte, problème chiffré, objectifs, périmètre, gouvernance |
| [Budget](docs/02-budget.md) | Répartition des 20 000 € et retour sur investissement |
| [Planning](docs/03-planning.md) | 12 semaines, 5 jalons, rituels de suivi |
| [KPI et risques](docs/04-kpi-et-risques.md) | Indicateurs de succès et plan de mitigation |
| [Soutenance](docs/05-soutenance.md) | Déroulé des 15 minutes, script oral, questions probables |
| [Présentation reveal.js](docs/soutenance/) | Les 15 minutes en 13 slides, notes de présentateur et chronomètre |
| [Brief technique du site](docs/06-brief-technique-site-web.md) | Spécifications pour l'équipe web |

## Rôles

| Rôle | Périmètre |
|---|---|
| Chef de projet interne | Cadrage, planning, budget, arbitrages, recette |
| UX/UI Designer | Parcours, maquettes, charte graphique |
| Développeur front | Intégration, pages, tunnel de réservation |
| Développeur back | Base de données, paiement, back-office |

### Matrice RACI

**R** Réalise · **A** Approuve (une seule personne par ligne) · **C** Consulté · **I** Informé

| Tâche | Chef de projet | Designer | Dev front | Dev back | Direction |
|---|:---:|:---:|:---:|:---:|:---:|
| Cadrage, budget et planning | **A/R** | C | I | I | C |
| Maquettes et charte graphique | A | **R** | C | C | I |
| Développement du site (vitrine, réservation, paiement) | A | C | **R** | **R** | I |
| Recette et tests utilisateurs | **A/R** | R | C | C | I |
| Mise en production et lancement | **A/R** | R | C | C | I |

> `A/R` signifie que la même personne approuve et réalise la tâche. Deux `R` sur une ligne indiquent un travail partagé entre deux personnes.

## Méthode et suivi

Méthode **agile**, en 3 lots de 4 semaines (le besoin bouge, le client veut voir tôt). Budget et date restent fixes.

Suivi des tâches : [trello.com/b/Msx4peLi/basic-it](https://trello.com/b/Msx4peLi/basic-it)

## Structure du dépôt

```
Basic-IT/
├── src/          # application Next.js : routes, composants et logique serveur
├── public/       # images et fichiers statiques
├── scripts/      # scripts de développement et de maintenance
├── data/         # données JSON locales, dont les réservations
├── docs/         # documentation de pilotage et présentation de soutenance
├── package.json
├── bun.lock
└── README.md
```

## Statut

- [x] Entreprise et problème définis
- [x] Budget et planning cadrés
- [ ] Maquettes validées (J2 — semaine 3)
- [ ] Vitrine en préprod (J3 — semaine 6)
- [ ] Parcours de réservation complet (J4 — semaine 9)
- [ ] Site en ligne (semaine 11)
- [ ] Livraison finale (J5 — 26 mars 2027)

## Le site web

L'application Next.js est à la racine du dépôt : `src/` pour le code, `public/` pour les images.

| Élément | Valeur |
|---|---|
| Stack | Next.js 16, React 19, TypeScript, Tailwind v4, GSAP, Stripe Checkout (test) |
| Lancer | `bun install` puis `bun run dev` |
| Vérifier | `bun run lint` et `bunx tsc --noEmit` |
| Document détaillé | [Documentation du site](docs/07-documentation-site.md) |

