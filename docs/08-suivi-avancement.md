# Suivi d'avancement

Dernière mise à jour : **30 novembre 2026**.

Ce document distingue l'état du prototype présent dans le dépôt et les jalons de pilotage prévus en 2027. Le tableau Trello public n'a pas pu être exporté lors de cette mise à jour : le snapshot de la section 5 est donc reconstitué à partir des documents et du dépôt, puis à synchroniser dans Trello.

Sources : `docs/01-note-de-cadrage.md`, `docs/03-planning.md`, `docs/06-brief-technique-site-web.md`, `docs/07-documentation-site.md` et routes de l'application.

## 1. Jalons J1 à J5

À la date de mise à jour, aucun jalon du projet 2027 n'est encore engagé. Les dates réelles ne sont pas inventées : la colonne « réelle ou prévue » reprend la prévision tant que le jalon n'est pas validé.

| Jalon | Date prévue | Date réelle ou prévue | Statut | Preuve |
|---|---|---|---|---|
| J1 Cadrage validé | 10 janvier 2027 | Prévue : 10 janvier 2027 | À venir | À produire : note de cadrage signée, objectifs et budget validés par la direction |
| J2 Maquettes validées | 24 janvier 2027 | Prévue : 24 janvier 2027 | À venir | À produire : huit écrans testés auprès de cinq clients et périmètre MVP figé |
| J3 Vitrine en préprod | 14 février 2027 | Prévue : 14 février 2027 | À venir | À produire : URL de préproduction, captures des pages publiques et procès-verbal de revue |
| J4 Parcours complet | 7 mars 2027 | Prévue : 7 mars 2027 | À venir | À produire : test de réservation, paiement Stripe et email de confirmation de bout en bout |
| J5 Livraison finale | 26 mars 2027 | Prévue : 26 mars 2027 | À venir | À produire : site en production, formation des 20 salariés, dossier remis et soutenance |

## 2. Avancement par lot

Les pourcentages sont des estimations de complétude fonctionnelle fondées sur le cadrage, le brief technique et le prototype. Ils ne constituent pas une mesure Trello et doivent être confirmés pendant la recette. Une démonstration locale n'est pas équivalente à un livrable de production.

| Lot | Avancement estimé | État | Livré dans le prototype | Reste à faire | Preuve |
|---|---:|---|---|---|---|
| Vitrine | 60 % | Prototype disponible | Page unique avec concept, formats, coachs, planning sur sept jours, contact et photographies | Valider les contenus et tarifs ; compléter offres, mentions légales et confidentialité ; tester responsive, SEO et RGAA | `docs/07-documentation-site.md`, `src/app/page.tsx` |
| Réservation | 50 % | Parcours de démonstration | Choix du créneau, formulaire, réservation en attente, Stripe Checkout en mode test, webhook, page de retour et confirmation email conditionnelle | Ajouter abonnement, espace client, historique et annulation à plus de 24 h ; ajouter le rappel J-1 ; tester le parcours mobile et SMTP | `src/components/BookingModule.tsx`, `src/app/api/checkout/route.ts`, `src/app/api/stripe/webhook/route.ts` |
| Admin | 25 % | Administration limitée | Authentification par mot de passe, liste des réservations, recherche, filtre par format, revenu confirmé et suppression | Créer, modifier et annuler les créneaux ; exporter en CSV ; gérer les rôles ; ajouter l'audit et la sauvegarde | `src/components/AdminDashboard.tsx`, `src/app/api/admin/bookings/route.ts` |

## 3. Top 3 des risques

| Rang | Risque | Criticité | Propriétaire | Prochaine action | Revue |
|---:|---|---:|---|---|---|
| 1 | R11 : perte ou corruption des réservations dans le fichier JSON mono-fichier | 12 | Développeur back | Décider de la base cible et prouver une sauvegarde avec restauration | 14 février 2027 |
| 2 | R12 : dépendance à un seul développeur pour un module critique | 12 | Chef de projet | Désigner les binômes et documenter les procédures de relève | 10 janvier 2027 |
| 3 | R01 et R08 : validation et dépendance du compte Stripe | 12 maximum | Développeur back | Ouvrir le compte en S1, suivre la validation et conserver un repli sans paiement | 15 janvier 2027 |

R02, la dérive du périmètre, est également cotée 12. Elle est revue à J2 avant de figer le MVP.

## 4. Décisions récentes

| Date | Décision ou constat | Motif | Impact sur le pilotage |
|---|---|---|---|
| 30 novembre 2026 | Le prototype utilise Next.js plutôt que le CMS recommandé dans le brief technique | Stack déjà présente dans le dépôt et adaptée à la démonstration | Arbitrage à formaliser : le poste de licence CMS et l'autonomie des salariés doivent être réévalués |
| 30 novembre 2026 | Stripe reste en mode test et les clés live sont refusées | Éviter tout débit réel pendant la démonstration | La validation du compte live devient un point de passage avant J4 |
| 30 novembre 2026 | Le fichier JSON local est accepté pour le prototype, pas pour la production | Écrire atomiquement et verrouiller le fichier suffit pour la démo, pas pour la durabilité | Migration et restauration testée requises avant la mise en ligne |
| 30 novembre 2026 | L'espace client, l'annulation client, l'export CSV et le rappel J-1 sont absents du prototype | Ne pas présenter ces fonctions comme livrées | Ce sont des écarts du MVP à traiter avant la recette, pas des reports automatiques en phase 2 |
| 30 novembre 2026 | Le suivi Trello reste la source de vérité une fois le tableau accessible | Éviter plusieurs avancements parallèles | Le snapshot reconstitué ci-dessous doit être rapproché du tableau réel |

## 5. Snapshot du tableau Trello

Tableau de référence : [Basic IT sur Trello](https://trello.com/b/Msx4peLi/basic-it).

**Limite de ce snapshot :** l'accès direct au tableau a échoué pendant la mise à jour. Les colonnes et cartes ci-dessous forment un snapshot documentaire à synchroniser, pas un export en direct du tableau.

| Colonne proposée | Tâches à synchroniser | État documentaire |
|---|---|---|
| Backlog | Migration de la base de données ; sauvegarde et restauration ; espace client ; historique ; annulation à plus de 24 h ; abonnement ; gestion des créneaux ; export CSV ; rappel J-1 ; RGPD ; RGAA ; droits Pexels | Non commencé |
| À faire | Créer la baseline Trello ; affecter propriétaires et échéances ; ouvrir le compte Stripe en S1 ; produire les huit maquettes ; valider les contenus et tarifs | À planifier |
| En cours | Aucune carte confirmée sans accès au tableau réel | À confirmer dans Trello |
| En validation | Vitrine prototype ; parcours de réservation Stripe test ; administration des réservations | Validation fonctionnelle à exécuter |
| Terminé prototype | Application Next.js ; réservation en attente ; webhook Stripe idempotent ; écriture JSON atomique et verrou ; compteurs publics sans données personnelles ; documentation du site | Preuve dans le dépôt et `docs/07-documentation-site.md` |
| Bloqué | Aucun blocage confirmé. Points à qualifier : accès Trello, compte Stripe live, domaine de production et sauvegardes | Qualification requise |

## 6. Points à arbitrer au prochain comité

1. Confirmer Next.js comme stack cible ou revenir au CMS prévu au brief.
2. Fixer la solution de stockage et le responsable des sauvegardes avant J3.
3. Trancher les écarts de règles métier : tarif de démonstration à 25 € contre hypothèse de panier moyen à 20 €, annulation annoncée à 12 h contre règle MVP à 24 h.
4. Rapprocher ce snapshot du tableau Trello et dater la prochaine mise à jour.
