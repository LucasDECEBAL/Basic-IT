# Note de cadrage — Basic IT

| | |
|---|---|
| **Projet** | Création du site web de Basic IT |
| **Maître d'ouvrage** | Basic IT — salle de sport et coaching, 20 salariés |
| **Équipe projet** | 4 personnes, en interne |
| **Budget** | 20 000 € maximum |
| **Durée** | 12 semaines — du lundi 4 janvier 2027 au vendredi 26 mars 2027 |
| **Version** | 1.0 |

---

## 1. Contexte

Basic IT est une salle de sport et de coaching de 20 salariés. L'entreprise n'a **aucun site web** : l'ensemble des inscriptions, des réservations de séances et des demandes d'information se fait par téléphone ou directement à l'accueil.

Résultat : l'accueil est saturé, les créneaux se remplissent mal et les prospects qui cherchent une salle en ligne ne trouvent rien.

## 2. Problème

| Symptôme | Indicateur | Conséquence |
|---|---|---|
| Réservation en ligne impossible | 0 réservation web | Le client doit appeler pendant les heures d'ouverture |
| Clients qui renoncent | Hypothèse de **50 / semaine**, issue de l'accueil, à confirmer en semaine 1 | ≈ 217 / mois, ≈ 2 600 / an |
| Appels manqués | ≈ 20 / jour | Leads perdus, accueil saturé |
| Visibilité | Aucune présence web | Image dégradée face aux salles concurrentes |

## 3. Coût du problème

Hypothèses à valider en semaine 1 par les entretiens clients :

- Panier moyen d'une séance : **20 €**
- Sur la base de l'hypothèse retenue : **1 000 € / semaine**
- Soit **≈ 52 000 € de chiffre d'affaires manqué par an**

**Retour sur investissement** : à raison de 4 000 € de chiffre d'affaires récupéré par mois, un budget de 20 000 € est amorti en **environ 5 mois**.

## 4. Pitch du projet

> « Pour les sportifs qui ne pouvaient réserver qu'au téléphone, Basic IT est le site de réservation en ligne qui évite de passer par un accueil saturé. »

### Le projet en six questions (QQQQCP)

| Question | Réponse |
|---|---|
| **Quoi ?** | Le site web de Basic IT : vitrine, réservation, paiement Stripe (mode test) et back-office. |
| **Qui ?** | 4 personnes en interne, pour 20 salariés et les clients de la salle. |
| **Où ?** | En ligne, sur `basicit.fr`. Projet mené au studio, Paris 11e. |
| **Quand ?** | Du 4 janvier au 26 mars 2027, 12 semaines. Mise en ligne le 21 mars. |
| **Comment ?** | Agile, 3 lots de 4 semaines, suivi Trello, budget 20 000 €. |
| **Pourquoi ?** | Récupérer les clients qui renoncent faute de réservation en ligne et réduire le chiffre d'affaires manqué. |
| **Combien ?** | 20 000 € de budget, 30 jours-homme, marge de 10 % incluse. |

## 5. Objectifs

| Objectif | Indicateur | Cible | Échéance |
|---|---|---|---|
| Rendre la réservation possible 24h/24 | Réservations en ligne / semaine | 50 puis 80 | S+4 / S+8 après la mise en ligne |
| Récupérer les clients perdus | Clients récupérés / semaine | 30 (60 %) | 3 mois |
| Désengorger l'accueil | Appels manqués / jour | −50 % | 1 mois |
| Réduire les absences | Taux de no-show | ≤ 10 % | 1 mois |
| Fiabiliser le planning | Créneaux saisis dans le back-office | 100 % | Semaine 11 |

## 6. Périmètre

### Dans le périmètre (MVP — livré le 26 mars 2027)

1. Site vitrine : accueil, offres et abonnements, planning des cours, coachs, contact.
2. Réservation d'une séance en ligne en 3 clics.
3. Paiement en ligne (Stripe) : séance à l'unité ou abonnement mensuel.
4. Espace client : historique, annulation gratuite jusqu'à 24 h avant.
5. Back-office : gestion des créneaux, liste des réservations, export CSV.
6. Emails automatiques : confirmation et rappel J-1.
7. Site responsive (consultable depuis mobile via navigateur).
8. Conformité : HTTPS, RGPD, mentions légales.

### État du prototype

Le prototype est une démonstration et ne couvre pas tout le MVP prévu. La règle projet reste l'annulation gratuite jusqu'à 24 h avant. Le site affiche 12 h et n'implémente aucune annulation.

| Fonctionnalité prévue | État du prototype |
|---|---|
| Espace client | Absent : aucun historique ni espace connecté |
| Annulation | Non implémentée : l'interface affiche 12 h au lieu de la règle projet de 24 h |
| Export CSV | Absent : aucun export des réservations |
| Rappel J-1 | Absent : aucun email automatique de rappel |
| Profils admin | Absents : accès unique par mot de passe, sans comptes ni rôles distincts |
| Abonnements | Absents : aucune souscription mensuelle dans le prototype |

### Hors périmètre

| Élément | Décision | Raison |
|---|---|---|
| Application mobile native (iOS / Android) | **Exclu** | Coût, stores, double maintenance — un site responsive couvre le besoin |
| Programme de fidélité / parrainage | Phase 2 | Confort, pas critique |
| Cartes cadeaux, paiement en 3× | Phase 2 | Complexité financière |
| Espace coach, blog, avis clients | Phase 2 | Après stabilisation |
| Réservation par téléphone | Conservée | Canal de secours pour les clients non connectés |

## 7. Livrables

| Livrable | Responsable | Échéance |
|---|---|---|
| Note de cadrage validée | Chef de projet | J1 — 10 janvier |
| Maquettes des 8 écrans + charte | Designer | J2 — 24 janvier |
| Site vitrine en préprod | Dev front + back | J3 — 14 février |
| Parcours de réservation et paiement | Dev back | J4 — 7 mars |
| Recette validée | Chef de projet | 14 mars |
| Site en ligne + formation des 20 salariés | Chef de projet | 21 mars |
| Dossier de projet et soutenance | Toute l'équipe | J5 — 26 mars |

## 8. Équipe et rôles

| Rôle | Missions | Charge |
|---|---|---|
| Chef de projet interne | Cadrage, planning, budget, arbitrages, recette, soutenance | 8 j |
| UX/UI Designer interne | Cadrage UX, parcours, tests utilisateurs, suivi de la prestation | 6 j |
| Développeur front | Intégration responsive, pages, tunnel de réservation | 8 j |
| Développeur back | Base de données, paiement, back-office, sauvegardes | 8 j |

**Total : 30 jours-homme** valorisés à 300 €/jour.

Répartition retenue : 8 + 6 + 8 + 8 = 30 jours-homme, soit 30 × 300 = 9 000 €. Les 6 jours du designer interne couvrent le cadrage UX, les parcours, les tests utilisateurs et le suivi. La prestation externe de 2 500 € produit les 8 écrans et la charte, en plus de ces jours internes.

## 9. Gouvernance

### Méthode : agile, en 3 lots de 4 semaines

| Question | Réponse |
|---|---|
| Le besoin est-il clair dès le début ? | En partie : le problème est chiffré, les détails ne le sont pas |
| Le besoin va-t-il changer ? | Oui, à chaque démonstration |
| Le client veut-il voir avant la fin ? | Oui : vitrine testable en S6, réservation en S9 |

**Deux raisons de choisir l'agile plutôt que la cascade :**

1. **Le besoin va bouger.** On ne connaît pas tout le détail en janvier. Chaque lot s'ajuste, sans tout casser.
2. **Le client veut voir vite.** Vitrine en semaine 6, réservation en semaine 9 : on valide avant la fin, pas après.

Le budget (20 000 €) et la date (26 mars) restent **fixes** : c'est un agile cadré, pas un prétexte pour dériver. Seuls l'ordre et le détail des fonctionnalités bougent.

**Suivi des tâches** : [trello.com/b/Msx4peLi/basic-it](https://trello.com/b/Msx4peLi/basic-it) — tableau partagé avec la direction, source de vérité pour l'avancement.

### Rituels

| Rituel | Fréquence | Participants | Sortie |
|---|---|---|---|
| Point d'équipe | Lundi 9h, 30 min | Les 4 | Avancement, blocages, priorités de la semaine |
| Revue de jalon | Fin de phase | Les 4 + direction | Validation ou replanification |
| Comité de suivi | Toutes les 3 semaines | Chef de projet + direction | Budget, risques, arbitrages |

Règle d'arbitrage : **tout ce qui n'est pas dans le MVP est refusé** pendant les 12 semaines. Les demandes sont notées pour la phase 2.

## 10. Hypothèses et contraintes

- Les 4 membres de l'équipe restent disponibles environ 2,5 jours / semaine sur le projet.
- Le compte Stripe est créé dès la semaine 1 (délai de validation bancaire).
- Le planning des cours et les tarifs sont fournis par la direction en semaine 1.
- Aucun budget supplémentaire au-delà de 20 000 €.
- Pas d'application mobile, pas de refonte de l'identité visuelle.

## 11. Critères de succès du projet

Le projet est réussi si, **3 mois après la mise en ligne** :

- au moins **50 réservations par semaine** passent par le site ;
- au moins **30 clients estimés perdus** sont récupérés chaque semaine ;
- les appels manqués à l'accueil ont **baissé de moitié** ;
- le budget de 20 000 € n'est **pas dépassé**.
