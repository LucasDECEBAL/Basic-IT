# Soutenance — Basic IT

Présentation du projet au format **reveal.js 5.2.1** (HTML/JS), utilisable hors ligne, sans installation.

## Ouvrir la présentation

Double-clique sur `index.html`. C'est tout : aucune dépendance externe, tout est dans le dossier.

## Commandes

| Touche | Action |
|---|---|
| `→` / `Espace` | Slide suivante |
| `←` | Slide précédente |
| `S` | Ouvre la vue présentateur (notes + chrono) |
| `F` | Plein écran |
| `R` | Remet le chronomètre à zéro |
| `Échap` | Vue d'ensemble des slides |
| `?` | Aide |

Le chronomètre en bas à droite passe au rouge au-delà de **15 minutes** : c'est l'outil de répétition.

## Exporter en PDF (pour rendre ou imprimer)

1. Ouvre `index.html?print-pdf` dans **Chrome**.
2. `Ctrl + P` → destination « Enregistrer au format PDF ».
3. Marges : **Aucune** · Graphiques d'arrière-plan : **cochés** · Paysage.

## Version PowerPoint

`Basic-IT ( Julien Fretille, Antoine Boullanger, Mattia, Lucas Décébal-Danger ).pptx` est la même présentation au format natif PowerPoint (16:9, environ 620 Ko), pour les cas où seule une salle avec PowerPoint est disponible.

| Point | Détail |
|---|---|
| Format | `.pptx` 13,333 × 7,5 in (16:9) |
| Slides | 17, contenu et chiffres alignés sur la version reveal.js |
| Notes | Les notes de présentateur sont dans la zone « Commentaires » de chaque slide |
| Police | Segoe UI (installée par défaut sur Windows) |
| Thème | Palette du site : fond écrue `#F7F8F5`, vert forêt `#0B2B20`, sauge `#8EA89D` |

La diapositive WBS est intégrée au même récit de 17 slides dans le deck reveal.js et le `.pptx`.

À privilégier : la version reveal.js pour la projection, le `.pptx` si l'établissement impose PowerPoint. Les deux se mettent à jour séparément : toute modification de contenu doit être reportée dans les deux.

## Animations

Les deux supports animent l'arrivée des éléments, sans jamais masquer de contenu (une impression ou un export PDF reste complet).

**Version web** — en CSS pur, déclenché par la classe `.present` de reveal :

- titres et textes : montée de 18 px avec fondu, 0,55 s ;
- cartes, chiffres et étapes : même effet, décalé de 80 ms par élément (effet cascade) ;
- barres des étapes du parcours : croissance horizontale depuis la gauche ;
- citation du pitch : fondu simple, 0,7 s.

Les animations se rejouent à chaque retour sur une slide et se désactivent automatiquement si le système demande « réduire les animations » (`prefers-reduced-motion`).

**Version PowerPoint** — animations natives (fondu, 0,45 s, déclenchement « avec la précédente », décalage de 80 ms). Elles sont appliquées par script après génération :

```powershell
$deck = "docs/soutenance/Basic-IT ( Julien Fretille, Antoine Boullanger, Mattia, Lucas Décébal-Danger ).pptx"
powershell -File docs/soutenance/tools/ajouter-animations.ps1 -Path $deck
```

Le script nécessite PowerPoint installé. Il supprime les animations existantes avant de les recréer, donc il est réexécutable sans risque. **Attention** : régénérer le `.pptx` depuis le générateur efface les animations, il faut relancer le script.

## Contenu

17 slides, alignées sur `docs/05-soutenance.md` :

| Slide | Sujet | Temps |
|---|---|---|
| 1 | Couverture | 1 min |
| 2 | Le pitch en une phrase | 30 s |
| 3 | QQQQCP | 45 s |
| 4 | Le problème chiffré | 2 min 15 |
| 5 | Le coût du problème | — |
| 6 | La solution | 2 min 30 |
| 7 | Parcours client | — |
| 8 | Démonstration | 2 min 30 |
| 9 | Back-office | — |
| 10 | WBS : le site découpé en 6 lots | 30 s |
| 11 | Budget en trois blocs | 1 min |
| 12 | Planning | 1 min 30 |
| 13 | Méthode agile et suivi Trello | 1 min |
| 14 | Risques | 1 min 15 |
| 15 | KPI | 1 min 15 |
| 16 | Fiche projet (à laisser affichée) | 30 s |
| 17 | Conclusion | 1 min 30 |

Chaque slide contient des **notes de présentateur** (touche `S`) avec le script et les réponses aux questions probables.

## Captures du site

Trois captures réelles, prises sur le site en local (`bun dev`, Chrome headless), sont disponibles. Deux servent la slide de démonstration :

| Fichier | Contenu |
|---|---|
| `captures-site/accueil.png` | Page d'accueil : accroche, formats, CTA |
| `captures-site/reservation.png` | Module de réservation complet (créneaux, places restantes) |
| `captures-site/paiement-stripe.png` | Formulaire + bloc Stripe en mode test |

**Paiement** : le site utilise Stripe avec une clé de test. La carte `4242 4242 4242 4242` simule le paiement, aucun débit n'est réel et aucun email n'est envoyé. C'est écrit dans l'interface, donc c'est vérifiable en soutenance.

## Aperçus

Les 16 fichiers `slide-01.png` à `slide-16.png` sont présents en 1280×720 dans `apercus/`. Ils correspondent à l'ancienne version du deck. L'ajout de la WBS en slide 10 impose de régénérer les 17 aperçus avant diffusion. Cette régénération n'a pas été effectuée dans ce changement.

Régénération (Chrome installé) :

```powershell
$base = "file:///C:/Users/lucas/Desktop/Basic%20IT/Basic-IT/docs/soutenance/index.html"
0..16 | ForEach-Object {
  $n = "{0:D2}" -f ($_ + 1)
  & "C:\Program Files\Google\Chrome\Application\chrome.exe" `
    --headless=new --disable-gpu --hide-scrollbars --window-size=1280,720 `
    --screenshot="apercus\slide-$n.png" --virtual-time-budget=4000 "$base#/$_"
}
```

## Structure

```
soutenance/
├── index.html          # la présentation
├── deck.css            # thème Basic IT (écru, forêt, sauge)
├── apercus/            # captures PNG existantes, version 16 slides (1280×720)
├── captures-site/      # captures du site réel (accueil, réservation, Stripe)
├── tools/              # script d'animations PowerPoint
└── reveal/             # reveal.js 5.2.1, copie locale (MIT)
    ├── LICENSE
    ├── dist/           # reveal.js, reveal.css, thème black + police
    └── plugin/         # notes (vue présentateur) et search
```

La bibliothèque est **vendorisée** : elle ne dépend pas d'un CDN, donc la présentation fonctionne même sans Wi-Fi le jour J. Seuls les fichiers réellement utilisés ont été conservés (tout le reste a été retiré pour rester sous 1 Mo).

Licence reveal.js : MIT — © Hakim El Hattab, voir `reveal/LICENSE`.
