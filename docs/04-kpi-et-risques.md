# KPI et gestion des risques

Dernière mise à jour : 30 novembre 2026.

## 1. Indicateurs clés

| KPI | Situation actuelle | Objectif | Échéance | Source |
|---|---|---|---|---|
| Réservations en ligne / semaine | 0 | 50 puis 80 | S+4 puis S+8 | Back-office |
| Clients perdus récupérés / semaine | 50 perdus | 30 récupérés (60 %) | 3 mois | Comparaison réservations |
| Taux de conversion visiteur → réservation | Non renseigné | ≥ 3 % | 1 mois | Analytics |
| Appels manqués à l'accueil / jour | ≈ 20 | ≤ 10 | 1 mois | Relevé accueil |
| Taux de no-show | Non mesuré | ≤ 10 % | 1 mois | Back-office |
| Créneaux saisis dans le back-office | Cahier papier | 100 % | Semaine 11 | Audit interne |
| Délai de réponse à une demande | 24 h et plus | < 1 h (email auto) | Semaine 11 | Boîte contact |
| Disponibilité du site | Non renseigné | ≥ 99,5 % | En continu | Monitorage |

### Comment on mesure

- **Analytics** installé en semaine 11 : visites, pages vues, taux de conversion, appareils.
- **Back-office** : le nombre de réservations est la source de vérité, pas le ressenti de l'accueil.
- **Relevé hebdomadaire** des appels manqués par la personne à l'accueil (une ligne par jour).
- Bilan KPI à **J+30 et J+90** après la mise en ligne, présenté à la direction.

## 2. Risques

### Cotation

- **Impact** : 1 = faible, 2 = modéré, 3 = important, 4 = critique.
- **Probabilité** : 1 = rare, 2 = possible, 3 = probable, 4 = très probable.
- **Criticité** : impact × probabilité.
- **Niveaux** : 1 à 3 faible, 4 à 6 modérée, 8 à 9 élevée, 12 à 16 critique.
- La prochaine revue est contrôlée au comité de suivi toutes les trois semaines et à chaque jalon. Le propriétaire prépare la mitigation et remonte tout dépassement.

Le registre est trié par criticité décroissante, puis par identifiant.

| ID | Risque | Impact | Probabilité | Criticité | Propriétaire | Prochaine revue | Mitigation |
|---|---|---:|---:|---:|---|---|---|
| R01 | Compte Stripe non validé à temps | 4 | 3 | 12 | Développeur back | 15 janvier 2027 | Compte ouvert en S1 ; validation bancaire suivie chaque semaine ; repli « demande de séance sans paiement » prêt en J4 |
| R02 | Dérive du périmètre | 4 | 3 | 12 | Chef de projet | 24 janvier 2027 | MVP figé en J2 ; toute demande nouvelle notée pour la phase 2 ; marge de 10 % réservée aux imprévus |
| R11 | Perte ou corruption des réservations dans le fichier JSON mono-fichier | 4 | 3 | 12 | Développeur back | 14 février 2027 | Migrer vers une base gérée avant production ; sauvegardes quotidiennes hors du serveur ; restauration testée avant J3 ; surveiller l'espace disque |
| R12 | Dépendance à un seul développeur pour un module critique | 4 | 3 | 12 | Chef de projet | 10 janvier 2027 | Désigner un binôme par module ; revues de code croisées ; runbooks de démarrage et de dépannage ; aucune mise en production sans relève identifiée |
| R03 | Les salariés continuent le cahier papier | 3 | 3 | 9 | Chef de projet | 15 mars 2027 | Deux référents internes ; deux sessions de formation ; fiche d'une page ; comparaison hebdomadaire papier et back-office |
| R06 | Faible trafic au lancement | 3 | 3 | 9 | Chef de projet | 21 mars 2027 | Budget communication de 2 500 € ; Google Business ; posts sur les réseaux sociaux ; flyers ; suivi du taux de conversion |
| R10 | Non-conformité d'accessibilité RGAA | 3 | 3 | 9 | Développeur front | 14 février 2027 | Audit manuel et automatisé ; navigation clavier, focus visibles, contrastes et textes alternatifs ; corrections avant la recette |
| R04 | Fuite de données ou non-conformité RGPD | 4 | 2 | 8 | Développeur back | 14 février 2027 | HTTPS ; aucune carte bancaire stockée ; registre de traitement ; minimisation des données ; sauvegardes chiffrées et procédure de suppression |
| R07 | Perte d'un membre de l'équipe | 4 | 2 | 8 | Chef de projet | 10 janvier 2027 | Documentation continue ; binôme référent par module ; revue de planning à chaque comité |
| R08 | Dépendance au service Stripe : indisponibilité, suspension ou changement d'API | 4 | 2 | 8 | Développeur back | 7 mars 2027 | Suivre le statut Stripe ; webhooks idempotents et relances ; tests de refus et d'expiration ; repli sans paiement ; valider le compte live avant J4 |
| R05 | Coach absent ou cours annulé côté back-office | 3 | 2 | 6 | Référent planning | 28 février 2027 | Gestion des annulations dans le back-office ; notification des inscrits ; remboursement ou report ; règle des 24 h |
| R09 | Droits d'utilisation des photographies Pexels insuffisants | 3 | 2 | 6 | Designer | 24 janvier 2027 | Conserver l'URL source, la date de téléchargement et la licence ; vérifier les restrictions et droits à l'image ; remplacer par des photos propriétaires si nécessaire |

## 3. Plan de repli

Si à la fin de la **semaine 9** le parcours de réservation n'est pas fonctionnel :

1. On met en ligne uniquement la vitrine + un formulaire de demande de séance (sans paiement).
2. La réservation et le paiement basculent en semaine 12 / après le 26 mars.
3. L'objectif « 50 réservations en ligne » est repoussé de 3 semaines, le budget reste intact.

Cette décision se prend en revue de jalon, pas dans l'urgence.
