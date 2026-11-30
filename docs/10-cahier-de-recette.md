# Cahier de recette

Dernière mise à jour : **30 novembre 2026**.

## 1. Cadre de recette

- **Cible :** prototype du site Basic IT, pas encore un site de production.
- **Sources de constat :** `docs/01-note-de-cadrage.md`, `docs/06-brief-technique-site-web.md`, `docs/07-documentation-site.md` et inspection des routes et composants du dépôt.
- **Limite :** aucun test navigateur n'a été exécuté pour cette mise à jour. Un constat « documenté » ou « présent dans le code » doit être rejoué en recette avec une date, un testeur et une preuve.
- **Statuts :**
  - **Conforme** : résultat attendu obtenu et preuve jointe.
  - **Partiel** : une partie de l'exigence existe, mais le critère complet n'est pas couvert.
  - **À tester** : capacité présente ou à vérifier, sans preuve d'exécution.
  - **Non conforme** : fonction absente, règle contradictoire ou prérequis de production non satisfait.
  - **Bloqué** : test impossible dans l'environnement disponible.

## 2. Tests du MVP, huit points de la note de cadrage

| ID | Exigence | Prérequis | Étapes | Résultat attendu | Résultat constaté | Statut |
|---|---|---|---|---|---|---|
| MVP-01 | Site vitrine : accueil, offres et abonnements, planning des cours, coachs et contact | Application locale démarrée, contenus de démonstration disponibles | Ouvrir l'accueil ; parcourir les sections ; vérifier les offres, tarifs, planning, coachs et contact ; suivre le CTA de réservation | Toutes les rubriques attendues sont accessibles, à jour et reliées au parcours de réservation | Une page unique présente le concept, les formats, les coachs, le planning sur sept jours et le contact. Aucune page dédiée aux offres, abonnements ou mentions légales n'apparaît dans l'arborescence | Partiel |
| MVP-02 | Réservation d'une séance en ligne en trois clics | Créneau disponible, application locale, Stripe en mode test | Choisir un créneau ; saisir nom, courriel et téléphone ; lancer le paiement ; revenir sur la page de confirmation ; chronométrer | Une seule place est réservée, la confirmation est affichée et le parcours tient dans les trois clics annoncés | Le parcours choix, formulaire, réservation en attente, Stripe et retour est documenté et présent dans le code. Il n'a pas été rejoué ; l'occupation de démonstration est simulée | À tester |
| MVP-03 | Paiement Stripe pour une séance à l'unité ou un abonnement mensuel | Clés Stripe de test, listener webhook actif, carte `4242 4242 4242 4242` | Réserver une séance ; payer avec la carte de test ; vérifier le webhook et la confirmation ; rechercher un parcours d'abonnement | Le paiement de test confirme la réservation sans débit réel ; l'abonnement mensuel est également disponible | Stripe Checkout en mode test couvre la séance à l'unité et les clés live sont refusées. Aucun parcours d'abonnement mensuel n'est documenté | Partiel |
| MVP-04 | Espace client : historique et annulation gratuite jusqu'à 24 h avant | Compte client, réservation confirmée, horloge de test permettant une séance à plus de 24 h | Se connecter ; ouvrir l'historique ; annuler la réservation ; vérifier la libération de la place et le statut | L'historique est visible ; l'annulation à plus de 24 h est gratuite ; la place est libérée | Aucun espace client, historique ou annulation côté client n'existe. Le texte de l'interface annonce une annulation à 12 h, contradictoire avec la règle MVP à 24 h | Non conforme |
| MVP-05 | Back-office : gestion des créneaux, liste des réservations et export CSV | `ADMIN_PASSWORD` configuré, au moins une réservation de test | Se connecter à `/admin` ; rechercher et filtrer une réservation ; créer puis modifier un créneau ; annuler un cours ; exporter la semaine en CSV | Les créneaux sont gérables, les réservations sont listables et le fichier CSV est correct | L'admin affiche les réservations, la recherche, le filtre par format, le revenu confirmé et la suppression. La création de créneau, l'annulation de cours, l'export CSV et les deux rôles sont absents | Partiel |
| MVP-06 | Emails automatiques : confirmation et rappel J-1 | SMTP configuré, réservation confirmée, tâche planifiée J-1 disponible | Effectuer une réservation ; vérifier le courriel de confirmation ; simuler la veille de séance ; vérifier le rappel à 18 h | Deux courriels partent avec les bons détails et sans doublon | La confirmation part après confirmation du paiement si SMTP est configuré. Aucun rappel J-1 n'est documenté ni présent dans les routes | Partiel |
| MVP-07 | Site responsive consultable depuis un mobile | Navigateurs mobile, tablette et desktop, largeurs de test définies | Ouvrir l'accueil, la réservation et l'admin ; utiliser le menu mobile ; remplir le formulaire ; vérifier l'absence de débordement | Les parcours restent lisibles et utilisables sur les trois tailles d'écran | Le code utilise des styles responsive et un menu mobile. Aucune preuve de test multi-appareil n'est jointe | À tester |
| MVP-08 | Conformité : HTTPS, RGPD et mentions légales | URL publique ou de préproduction, certificat valide, pages légales, registre de traitement et procédure de suppression | Tester HTTP vers HTTPS ; vérifier le certificat ; consulter mentions légales, CGV et confidentialité ; vérifier consentement, conservation et suppression | HTTPS est obligatoire, les pages légales sont accessibles et les traitements RGPD sont documentés | Le HTTPS local via Portless est documenté. Le domaine de production n'est pas prouvé ; aucune page mentions légales, CGV ou confidentialité n'apparaît dans l'arborescence ; le registre et la procédure de suppression ne sont pas matérialisés | Non conforme |

## 3. Tests de la checklist du brief technique, section 8

| ID | Exigence | Prérequis | Étapes | Résultat attendu | Résultat constaté | Statut |
|---|---|---|---|---|---|---|
| REC-01 | Réserver une séance depuis un mobile en moins de deux minutes | Mobile, créneau disponible, Stripe de test | Démarrer le chronomètre ; choisir le créneau ; saisir les coordonnées ; payer ; constater la confirmation | Confirmation en moins de deux minutes, sans erreur ni débordement | Parcours mobile documenté, mais aucune mesure de temps ni exécution mobile jointe | À tester |
| REC-02 | Payer avec une carte de test Stripe et recevoir l'email de confirmation | Carte `4242 4242 4242 4242`, webhook actif, SMTP configuré | Payer ; vérifier la page de retour ; attendre le webhook ; contrôler la boîte de réception et l'admin | Paiement accepté, réservation confirmée, un seul courriel reçu | Le paiement de test et l'email conditionnel après webhook sont documentés. Le test complet avec SMTP n'a pas été exécuté | Partiel |
| REC-03 | Annuler une réservation à plus de 24 h et libérer la place | Réservation confirmée à plus de 24 h, espace client | Ouvrir l'historique ; annuler ; vérifier le statut et le compteur de places | Annulation gratuite, statut annulé et place immédiatement disponible | Fonction d'annulation client absente. Les suppressions de l'admin ne couvrent pas ce critère | Non conforme |
| REC-04 | Créer un créneau depuis le back-office en moins de 60 secondes | Session administrateur, données de cours et coach | Ouvrir la gestion des créneaux ; créer un cours ; renseigner date, heure, coach et places ; enregistrer | Créneau visible dans le planning en moins de 60 secondes | Aucun écran ni endpoint de création de créneau n'est présent | Non conforme |
| REC-05 | Exporter la liste des réservations de la semaine en CSV | Session administrateur, réservations sur la semaine | Filtrer la semaine ; lancer l'export ; ouvrir le fichier ; contrôler colonnes et lignes | CSV valide, complet et limité aux réservations sélectionnées | Aucun export CSV n'est présent dans l'admin ou les routes API | Non conforme |
| REC-06 | Affichage correct sur mobile, tablette et desktop | Matrice de navigateurs et tailles d'écran, captures à joindre | Tester les pages publiques, la modale de réservation, le retour Stripe et l'admin sur chaque cible | Aucun débordement, texte tronqué ou action inaccessible | Styles responsive présents, mais aucun résultat de test multi-appareil documenté | À tester |
| REC-07 | Aucune requête en HTTP et certificat valide | URL de préproduction ou production, outil de vérification HTTPS | Ouvrir l'URL en HTTP ; vérifier la redirection ; contrôler le certificat et les ressources mixtes | Redirection systématique vers HTTPS, certificat valide, aucune ressource HTTP | Le HTTPS local via Portless est documenté. La redirection du domaine final et l'absence de requêtes HTTP ne sont pas vérifiées | À tester |
| REC-08 | Restauration d'une sauvegarde testée avec succès | Sauvegarde quotidienne, environnement de restauration isolé, procédure écrite | Sauvegarder les données ; restaurer dans un environnement neuf ; comparer réservations et intégrité ; mesurer la durée | Données intégralement restaurées et procédure répétable | Le prototype stocke les réservations dans un fichier JSON local. Aucune sauvegarde quotidienne ni test de restauration n'est documenté | Non conforme |

## 4. Synthèse

| Statut | Nombre de cas |
|---|---:|
| Conforme | 0 |
| Partiel | 5 |
| À tester | 5 |
| Non conforme | 6 |
| Bloqué | 0 |
| **Total** | **16** |

**Décision de recette : le prototype n'est pas recevable pour une mise en production.** Il peut servir de démonstration locale avec Stripe en mode test et, pour les courriels, un SMTP configuré.

### Blocages à lever avant validation

1. Livrer l'espace client, l'historique et l'annulation à plus de 24 h.
2. Livrer la gestion des créneaux, l'export CSV et les rôles admin.
3. Livrer l'abonnement mensuel et le rappel J-1.
4. Produire les pages légales, le registre RGPD et la preuve HTTPS de production.
5. Mettre en place une sauvegarde quotidienne et une restauration testée.
6. Aligner les règles métier : 24 h pour l'annulation, tarifs validés par la direction.
7. Exécuter les 16 cas avec date, testeur, environnement et preuve, puis faire signer la recette par le chef de projet.

## 5. Écarts de contenu à arbitrer

| Sujet | Référence projet | Prototype | Décision requise |
|---|---|---|---|
| Tarif d'une séance | Panier moyen hypothétique de 20 € dans la note de cadrage | Prix de démonstration de 25 € | Valider les tarifs réels et mettre à jour le calcul de retour sur investissement |
| Délai d'annulation | Annulation gratuite jusqu'à 24 h | Textes d'interface à 12 h, sans fonction d'annulation | Confirmer 24 h et corriger les textes quand la fonction sera livrée |
| Occupation des places | Planning réel et places restantes fiables | Occupation de démonstration simulée | Remplacer la simulation par les données réelles avant production |
| Stack cible | CMS recommandé pour l'autonomie des salariés | Next.js avec admin sur mesure | Valider l'architecture cible et l'effort de formation |
