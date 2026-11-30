# Plan de communication

Dernière mise à jour : **30 novembre 2026**.

## 1. Objectif

Assurer un pilotage partagé du périmètre, du budget, des risques et de la recette, tout en préparant l'adoption du site par les 20 salariés et les clients. Le chef de projet est le point de convergence des informations destinées à la direction.

## 2. Matrice des parties prenantes

| Partie prenante | Objectif | Canal | Fréquence | Responsable | Format | Règle d'escalade |
|---|---|---|---|---|---|---|
| Direction | Valider les arbitrages, le budget, les risques et les jalons | Comité de suivi, revue de jalon, courriel de synthèse | Comité toutes les trois semaines, synthèse hebdomadaire, alerte immédiate si critique | Chef de projet | Tableau de bord d'une page et journal des décisions | Dépassement de 500 €, glissement de plus de deux jours ou risque coté 12 : décision demandée avant tout engagement |
| 20 salariés | Faire adopter le back-office et remonter les incidents ou besoins de formation | Deux sessions présentées, fiche d'une page, canal interne défini par la direction | Deux fois deux heures en S11, point hebdomadaire le premier mois, incident immédiat | Chef de projet et deux référents internes | Démonstration, guide d'usage et fiche d'incident | Blocage d'usage supérieur à un jour : chef de projet ; incident de production : alerte immédiate |
| Clients | Informer sur l'offre, confirmer les réservations et préserver un canal de secours | Site web, courriels transactionnels, réseaux sociaux et flyers | En continu à chaque réservation, campagne de lancement, rappel J-1 quand il sera livré | Chef de projet pour la communication, développeur back pour les transactionnels | Pages publiques, courriels types et message de service | Incident de réservation ou de paiement : message de service immédiat, repli téléphone ou accueil, chef de projet informé sous une heure |
| Prestataire design | Produire et faire valider les maquettes, la charte et les parcours | Outil de maquettes partagé, atelier de revue, commentaires centralisés | S2 et S3, puis revue à chaque démonstration de lot | Designer et chef de projet | Huit écrans, charte, annotations d'accessibilité et compte rendu de validation | Blocage de contenu ou d'accessibilité supérieur à 24 h : arbitrage du chef de projet ; retard de plus de deux jours : direction |
| Stripe | Sécuriser l'ouverture du compte, l'intégration Checkout et le traitement des incidents de paiement | Tableau de bord Stripe, documentation, ticket ou courriel de support | Ouverture en S1, suivi hebdomadaire jusqu'au live, incident à la demande | Développeur back | Checklist de validation, résultat des cartes de test et journal d'événements nettoyé | Échec de paiement ou webhook bloqué : suspension du parcours si nécessaire, chef de projet immédiatement, escalade support si plus de quatre heures |
| Hébergeur | Garantir la disponibilité, HTTPS, le nom de domaine et les sauvegardes | Console d'administration et ticket de support | Vérification hebdomadaire avant lancement, point mensuel ensuite, incident immédiat | Développeur back | Relevé de disponibilité, état du certificat et journal de sauvegarde | Indisponibilité supérieure à 15 minutes, certificat invalide ou sauvegarde en échec : chef de projet puis direction sans délai |

## 3. Rituels de communication

| Rituel | Participants | Fréquence | Entrée | Sortie |
|---|---|---|---|---|
| Point d'équipe | Quatre membres de l'équipe | Lundi, 30 minutes | Avancement Trello, blocages et risques | Priorités de la semaine et propriétaires |
| Revue de démonstration | Équipe et direction | Fin de chaque lot | Prototype et écarts constatés | Validation, corrections ou arbitrage |
| Comité de suivi | Chef de projet et direction | Toutes les trois semaines, 45 minutes | Budget, planning, registre des risques et KPI | Décisions tracées et actions datées |
| Point d'adoption | Chef de projet, deux référents et salariés concernés | Hebdomadaire le premier mois après lancement | Incidents, questions et comparaison avec le cahier papier | Corrections, formation complémentaire et communication interne |

## 4. Règles d'escalade

1. **N1, résolution par le responsable :** incident non critique traité dans les deux heures ouvrées, avec un contournement documenté.
2. **N2, chef de projet :** risque critique, blocage supérieur à un jour, désaccord entre parties prenantes ou impact sur un jalon. Le chef de projet propose un arbitrage et une date de décision.
3. **N3, direction :** fuite de données, incident de paiement, indisponibilité majeure, dépassement de 500 € ou glissement de plus de deux jours. L'alerte est immédiate, puis confirmée par écrit.
4. **Incident de production :** alerte téléphonique ou canal interne immédiat, message de service si les clients sont touchés, ticket écrit avec heure, impact, contournement et prochain point de mise à jour.
5. **Confidentialité :** aucun mot de passe, clé Stripe, secret SMTP ou donnée personnelle n'est transmis dans Trello, un courriel ou un ticket. Les journaux sont nettoyés des secrets et données personnelles avant partage.
6. **Clôture :** chaque escalade se termine par une décision, un propriétaire, une échéance et un message destiné aux parties concernées.
