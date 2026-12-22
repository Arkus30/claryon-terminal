# CLARYON // Terminal

Site terminal futuristique pour le RP **Claryon — Âge des Conflits**.

## Structure

```
claryon-terminal/
├── index.html          → Accueil (camembert + annonces + ordres + news)
├── carte.html          → Carte interactive (iframe warmap)
├── personnages.html    → Roster + accomplissements
├── lore.html           → Archives du lore
├── css/terminal.css
├── js/
│   ├── chart-domination.js
│   ├── main.js
│   └── personnages.js
└── data/
    ├── characters.json
    ├── achievements.json
    └── news.json
```

## Mise en ligne (GitHub Pages)

1. Crée un nouveau repository GitHub
2. Upload tout le contenu de ce dossier
3. Settings → Pages → Source : Deploy from branch `main` / root
4. Le site sera dispo sur `https://TON_USERNAME.github.io/NOM_DU_REPO/`

## Modifier les données

- **News / Annonces / Ordres** → `data/news.json`
- **Personnages** → `data/characters.json`
- **Liste de tous les accomplissements** → `data/achievements.json`
- **Camembert** → pour l’instant données fictives dans `js/chart-domination.js`  
  (instructions pour brancher le Google Sheet à l’intérieur du fichier)

## Style

Terminal futuristique sombre (noir / cyan-vert).  
Police : JetBrains Mono.