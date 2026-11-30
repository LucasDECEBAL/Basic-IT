# Budget — 20 000 €

Enveloppe maximale : **20 000 €**. Le chiffrage se lit en trois blocs : la main-d'œuvre interne, les coûts externes, puis la réserve. Le total fait exactement 20 000 €.

## Synthèse

| Bloc | Montant | Part |
|---|---:|---:|
| 1. Main-d'œuvre interne | 9 000 € | 45 % |
| 2. Coûts externes | 9 000 € | 45 % |
| 3. Réserve | 2 000 € | 10 % |
| **Total** | **20 000 €** | **100 %** |

Le projet coûte donc **1 667 € par semaine** sur 12 semaines, soit **5 000 € par personne** de l'équipe.

## 1. Main-d'œuvre interne — 9 000 €

Coût interne chargé : **300 € par jour**, soit 42,86 €/heure sur une base de 7 heures.

| Rôle | Jours | Coût |
|---|---:|---:|
| Chef de projet | 8 | 2 400 € |
| UX/UI Designer | 6 | 1 800 € |
| Développeur front | 8 | 2 400 € |
| Développeur back | 8 | 2 400 € |
| **Total** | **30** | **9 000 €** |

Soit 210 heures de travail facturées au projet.

### Répartition par lot (WBS)

| Lot | Charge | Rôle | Coût |
|---|---:|---|---:|
| 1. Pilotage | 8 j | Chef de projet | 2 400 € |
| 2. Conception | 6 j | Designer | 1 800 € |
| 3. Vitrine | 4 j | Dev front | 1 200 € |
| 4. Réservation | 6 j | Front 4 j + back 2 j | 1 800 € |
| 5. Paiement | 3 j | Dev back | 900 € |
| 6. Back-office | 3 j | Dev back | 900 € |
| **Total** | **30 j** | | **9 000 €** |

> Hypothèse : les 30 jours sont la charge planifiée sur le chemin critique. Le temps d'apprentissage et les échanges informels ne sont pas refacturés au projet.

## 2. Coûts externes — 9 000 €

| Poste | Nature | Quantité | Prix unitaire | Total |
|---|---|---:|---:|---:|
| Design UX/UI | Prestataire : 8 écrans, charte, une passe de corrections | 1 forfait | 2 500 € | 2 500 € |
| Photo et vidéo | Demi-journée en studio + retouches | 1 | 600 € | 600 € |
| Impression | Flyers A6 | 1 000 | 0,40 € | 400 € |
| Publicité en ligne | Campagnes locales, 3 mois | 3 | 300 € | 900 € |
| Supports de lancement | Affichage vitrine, kakémono | 1 lot | 600 € | 600 € |
| Outillage et hébergement | Vercel 240 € + domaine 15 € + supervision 145 € + outils de test 1 100 € | 12 mois | — | 1 500 € |
| Maintenance année 1 | Mises à jour, sauvegardes, 4 interventions | 1 forfait | 1 000 € | 1 000 € |
| Frais Stripe | Intégration 500 € + provision commissions 300 € | 1 | 800 € | 800 € |
| Formation | 2 sessions de 2 h pour 20 salariés + documentation | 2 | 350 € | 700 € |
| **Total** | | | | **9 000 €** |

Les montants prestataires sont des **estimations à confirmer par devis** en semaine 1 ; tout écart supérieur à 10 % déclenche un arbitrage.

## 3. Réserve — 2 000 €

| Affectation | Montant | Seuil de déclenchement |
|---|---:|---|
| Aléa technique | 1 000 € | Blocage Stripe, correctif de sécurité, reprise d'un module |
| Aléa planning | 500 € | Report d'un jalon supérieur à 5 jours ouvrés |
| Aléa prestataire | 500 € | Dépassement du forfait design ou de la maintenance |
| **Total** | **2 000 €** | |

La réserve n'est **pas** un budget de confort : elle n'est consommée qu'avec l'accord du chef de projet et de la direction, et chaque tirage est tracé dans le compte rendu de comité.

## Règles de gestion

1. Aucun dépassement des 20 000 € : la réserve de 2 000 € est la seule variable.
2. Toute dépense supérieure à 500 € est validée par le chef de projet et la direction.
3. Un poste consommé en totalité ne peut pas être réalimenté par un autre sans arbitrage écrit.
4. Les frais Stripe sont plafonnés à 800 € : au-delà, ils sont absorbés par la commission client.

## Retour sur investissement

| Hypothèse | Valeur |
|---|---|
| Panier moyen | 20 € |
| CA manqué par semaine (hypothèse) | 1 000 € |
| CA manqué par an | ≈ 52 000 € |
| CA récupéré par mois | 4 000 € |
| Budget du projet | 20 000 € |
| **Délai d'amortissement** | **environ 5 mois** |

Argument de soutenance : le site n'est pas une dépense de 20 000 €, c'est la récupération d'environ 4 000 € de chiffre d'affaires par mois.
