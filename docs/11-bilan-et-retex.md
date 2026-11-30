# Bilan et retour d'expérience

Dernière mise à jour : **30 novembre 2026**.

## 1. Ce qui a été livré

### Documentation de pilotage

- Note de cadrage, budget, planning, indicateurs, risques et soutenance.
- Registre des risques coté avec propriétaires et dates de revue.
- Suivi d'avancement, plan de communication, cahier de recette et présent bilan.
- Documentation technique du prototype et de son lancement local.

### Prototype applicatif

- Site vitrine avec concept, formats, coachs, planning sur sept jours et contact.
- Parcours de réservation avec formulaire, réservation en attente et blocage de place.
- Stripe Checkout en mode test, vérification du webhook et page de retour.
- Courriel de confirmation après paiement, si SMTP est configuré.
- Back-office de démonstration avec authentification, liste, recherche, filtre par format et suppression des réservations.
- Stockage JSON local avec écriture atomique, verrou et expiration des réservations en attente.
- Compteurs publics de places sans exposition des noms ou courriels.

**Nature de la livraison : prototype de démonstration.** Stripe ne débite aucun montant réel, les contenus sont des exemples et la recette de production n'est pas validée.

## 2. Écarts

### Périmètre

| Écart | Référence | État du prototype | Conséquence |
|---|---|---|---|
| Espace client et historique | MVP, point 4 | Absent | Le client ne peut pas consulter ses réservations |
| Annulation gratuite à plus de 24 h | MVP, point 4 et checklist de recette | Absente ; textes d'interface à 12 h | Règle métier non livrée et incohérente |
| Abonnement mensuel | MVP, point 3 | Absent | Seule la séance à l'unité est couverte |
| Gestion des créneaux et annulation de cours | MVP, point 5 | Absente | Le planning reste statique dans le prototype |
| Export CSV | MVP, point 5 et checklist de recette | Absent | Pas d'exploitation externe des réservations |
| Rappel J-1 | MVP, point 6 | Absent | Risque de no-show non traité |
| Pages légales, RGPD et preuve HTTPS de production | MVP, point 8 | Incomplet | Mise en production bloquée |
| Rôles administrateur et salarié | Brief technique | Un seul mot de passe partagé | Droits et traçabilité insuffisants |

### Budget

- **Référence : 20 000 € maximum, dont 2 000 € d'imprévus.**
- **Coût réel consolidé : non disponible dans les documents consultés.** Aucun écart chiffré ne peut donc être affirmé.
- Aucune consommation de la marge n'est documentée à ce stade.
- Le prototype Next.js remet en cause le poste « licence CMS et module de réservation » de 1 200 € et demande de confirmer la part de design interne ou externe.
- Toute réaffectation doit être arbitrée par le chef de projet et la direction, sans dépasser l'enveloppe.

### Délai

- **Planning de référence : 4 janvier au 26 mars 2027, mise en ligne cible le 21 mars.**
- À la date de mise à jour, J1 à J5 sont encore à venir : aucun retard de jalon n'est mesurable.
- Le prototype existe avant le démarrage formel du projet, mais il ne satisfait pas la recette de production.
- La date de mise en ligne reste conditionnée à la livraison des écarts MVP, à la restauration d'une sauvegarde et à la validation Stripe live.

## 3. Ce qui a bien marché

1. **Un prototype tôt partageable :** la démonstration couvre le parcours principal et rend les écarts visibles.
2. **Stripe Checkout hébergé :** aucune donnée bancaire n'est stockée par Basic IT.
3. **Robustesse locale du parcours de paiement :** réservation en attente, place bloquée, webhook idempotent, libération à l'expiration et vérification de secours au retour.
4. **Protection des données publiques :** l'API publique ne renvoie que des compteurs de places.
5. **Stockage local défensif :** écriture atomique et verrou limitent les corruptions partielles et les accès concurrents, même si la solution reste insuffisante pour la production.
6. **Documentation exploitable :** le parcours de démonstration, les variables et les cartes de test sont décrits sans exposer les secrets.
7. **Une stack unique :** Next.js, TypeScript et Tailwind réduisent les outils à maintenir pour le prototype.

## 4. Leçons apprises

1. **Distinguer démonstration et production :** une démo fonctionnelle ne prouve ni la durabilité des données, ni la conformité, ni l'exploitation par 20 salariés.
2. **Figer les règles métier avant les textes :** les écarts 12 h contre 24 h et 20 € contre 25 € auraient dû être arbitrés avant l'interface.
3. **Choisir l'architecture cible explicitement :** le brief recommande un CMS, le dépôt utilise Next.js. L'arbitrage doit être tracé avec son impact budget et formation.
4. **Définir un « terminé » par lot :** chaque lot doit inclure tests, sauvegarde, restauration, accessibilité et preuve de recette.
5. **Ne pas confondre écriture atomique et sauvegarde :** un fichier JSON peut être corrompu, supprimé ou perdu avec le serveur.
6. **Traiter les dépendances externes en amont :** compte Stripe, hébergement, certificat et droits des photos doivent être validés avant les derniers jours.
7. **Réduire la dépendance à une personne :** binômes, revues croisées et runbooks sont nécessaires dès le premier lot.

## 5. Actions avant mise en production

Ces actions correspondent à des écarts du MVP. Elles ne doivent pas être reclassées en phase 2 pour masquer un reste à livrer.

| Priorité | Action | Propriétaire | Échéance cible | Critère de réussite |
|---|---|---|---|---|
| P0 | Choisir une base gérée, sauvegarder quotidiennement et tester une restauration | Développeur back | Avant J3 | Restauration complète dans un environnement isolé et procédure validée |
| P0 | Livrer l'espace client, l'historique et l'annulation à plus de 24 h | Développeur front et back | Avant J4 | Annulation gratuite, place libérée et statut visible |
| P0 | Livrer la gestion des créneaux, l'annulation de cours et l'export CSV | Développeur back | Avant J4 | Création en moins de 60 secondes, notification et CSV valide |
| P0 | Livrer l'abonnement mensuel et le rappel J-1 à 18 h | Développeur back | Avant J4 | Paiement d'abonnement et rappel reçu une seule fois |
| P0 | Produire mentions légales, CGV, confidentialité, registre RGPD et preuve HTTPS | Chef de projet et développeur back | Avant recette | Pages accessibles, redirection HTTPS et registre validé |
| P1 | Auditer et corriger l'accessibilité RGAA | Développeur front et designer | Avant recette | Clavier, focus, contrastes et textes alternatifs conformes au périmètre d'audit |
| P1 | Vérifier les licences Pexels et conserver les preuves | Designer | Avant J2 | URL source, licence et date conservées pour chaque photographie |
| P1 | Aligner tarifs, délai d'annulation et occupation réelle des places | Chef de projet | Avant recette | Règles métier validées par la direction et textes cohérents |
| P1 | Exécuter les 16 cas de recette et former les 20 salariés | Chef de projet | S10 et S11 | Cas conformes, preuves jointes et présence des salariés aux deux sessions |

## 6. Actions de phase 2

À lancer seulement après stabilisation du MVP et mesure des premiers KPI.

| Action | Valeur attendue | Propriétaire | Condition de lancement |
|---|---|---|---|
| Programme de fidélité ou parrainage | Améliorer la rétention et l'acquisition | Direction et chef de projet | MVP stable et réservations hebdomadaires suivies |
| Cartes cadeaux et paiement en plusieurs fois | Ouvrir de nouveaux usages d'achat | Direction et développeur back | Abonnement et Stripe live stabilisés |
| Espace coach | Préparer les interventions et suivre les séances | Direction | Gestion des créneaux et rôles admin livrés |
| Blog et avis clients | Renforcer le référencement et la confiance | Chef de projet et designer | Contenus validés et processus de modération défini |
| Réservation multi-salles | Accompagner l'ouverture d'autres sites | Direction et développeur back | Modèle de données et planning multi-salles validé |
| Tableau de bord analytique avancé | Suivre conversion, cohortes et rétention | Chef de projet | Analytics respectueux de la vie privée et données fiables |

L'application mobile native reste hors périmètre. Le site responsive est le canal retenu.

## 7. KPI à J+30 et J+90

Dates calculées sur la mise en ligne cible du **21 mars 2027** : J+30 le **20 avril 2027**, J+90 le **19 juin 2027**. Elles doivent être recalculées si le lancement glisse.

| KPI | Situation de départ | Cible à J+30 | Cible à J+90 | Source cible | État dans le prototype |
|---|---|---|---|---|---|
| Réservations en ligne par semaine | 0 | 50 | 80 | Réservations confirmées du back-office | Comptage possible sur données réelles, occupation de démonstration à retirer |
| Clients perdus récupérés par semaine | 50 clients perdus par semaine | Mesure à fiabiliser | 30 récupérés | Comparaison des demandes et réservations | Non instrumenté |
| Taux de conversion visiteur vers réservation | Non mesuré | ≥ 3 % | ≥ 3 % | Analytics respectueux de la vie privée | Non instrumenté |
| Appels manqués à l'accueil par jour | ≈ 20 | ≤ 10 | ≤ 10 | Relevé quotidien de l'accueil | Mesure externe au site |
| Taux de no-show | Non mesuré | Mesurer, cible ≤ 10 % | ≤ 10 % | Back-office et planning réel | Données réelles et rappel J-1 nécessaires |
| Créneaux saisis dans le back-office | Cahier papier | 100 % si l'admin est livré | 100 % | Audit interne et back-office | Gestion des créneaux absente |
| Délai de réponse à une demande | 24 h et plus | < 1 h pour les courriels automatiques | < 1 h | Boîte de contact et journal des courriels | Automatisation de contact non documentée |
| Disponibilité du site | Non mesurée | ≥ 99,5 % | ≥ 99,5 % | Monitorage de l'hébergeur | Non instrumenté |

**Règle de mesure :** une semaine complète du lundi au dimanche, mêmes sources et mêmes définitions à J+30 et J+90. Toute cible non mesurable est signalée comme telle, sans estimation artificielle.

## 8. Incohérences restantes à traiter

1. Le brief recommande un CMS, le prototype utilise Next.js.
2. Le cadrage décrit un designer interne, le budget prévoit aussi une prestation design externe.
3. Le panier moyen hypothétique est de 20 €, le prix de démonstration est de 25 €.
4. La règle MVP est une annulation à 24 h, les textes du prototype annoncent 12 h sans fonction d'annulation.
5. Le planning inclut les fonctions absentes du prototype dans le MVP ; elles restent à livrer avant recette.
6. Le tableau Trello n'a pas pu être exporté, le suivi écrit est donc un snapshot documentaire à rapprocher du tableau réel.
7. Le coût réel, la consommation de marge, le compte Stripe live et l'hébergement de production ne sont pas prouvés dans les documents consultés.
