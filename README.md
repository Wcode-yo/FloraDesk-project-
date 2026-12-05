# FloraDesk — Gestion de pépinière & météo agricole

FloraDesk est une application web de gestion de pépinière réalisée dans le cadre d'un projet individuel de formation à **YouCode (A1)**. Elle centralise les informations sur les plantes, facilite le suivi des stocks et permet de consulter la météo afin d'adapter leur entretien.

## Objectifs du projet

- Digitaliser la gestion de l'inventaire des plantes.
- Faciliter le suivi des quantités et anticiper les ruptures de stock.
- Aider à adapter l'arrosage aux conditions météorologiques.
- Proposer une interface simple, responsive et accessible.

## Fonctionnalités

### Tableau de bord

Les indicateurs sont calculés à partir des données de l'inventaire et actualisés après les modifications.

| Indicateur | Valeur initiale |
| --- | ---: |
| Références en stock | 120 |
| Unités en stock | 3 385 |
| Valeur de l'inventaire | 438 979 DH |
| Références en stock critique (quantité ≤ 5) | 30 |

### Gestion de l'inventaire (CRUD)

- Affichage des plantes sous forme de cartes.
- Ajout, modification et suppression de plantes avec confirmation pour la suppression.
- Validation des formulaires à l'aide d'expressions régulières (Regex).
- Badge « Stock critique » lorsque la quantité est inférieure ou égale à 5.

### Recherche, filtrage et tri

- Recherche par nom commun ou scientifique.
- Filtrage par catégorie de plante.
- Tri par nom, prix ou quantité, dans les deux sens.
- Message lorsqu'aucun résultat ne correspond à la recherche.

### Météo agricole

- Recherche ou sélection d'une ville.
- Récupération des conditions météo via Open-Meteo : température, vent et précipitations.
- Conseil d'entretien et d'arrosage selon les conditions météo.
- Indicateur de chargement et gestion des erreurs réseau ou de ville introuvable.

## Technologies utilisées

| Technologie / outil | Utilisation |
| --- | --- |
| HTML5 | Structure de l'interface |
| Bootstrap 5 | Mise en page responsive et composants visuels |
| JavaScript Vanilla (ES6+) | DOM, événements, CRUD et traitements des données |
| JSON | Données initiales des plantes |
| Open-Meteo | Géocodage et données météorologiques |
| SweetAlert2 | Confirmations et notifications |
| Git / GitHub | Versionnement et gestion du dépôt |
| Jira | Organisation et suivi des tâches |

## Structure du projet

```text
FloraDesk/
├── FloraDesk.html     # Interface principale
├── main.js            # Inventaire, CRUD, recherche, filtrage et tri
├── Validation.js      # Validation des formulaires
├── kpi.js             # Calcul des indicateurs
├── api.js             # Récupération de la météo
├── plants.json        # Données initiales
└── README.md          # Documentation
```

## Installation et lancement

1. Cloner le dépôt GitHub ou télécharger le projet depuis GitHub (`Code > Download ZIP`).
2. Ouvrir le dossier du projet dans Visual Studio Code.
3. Installer l'extension **Live Server** si nécessaire.
4. Faire un clic droit sur le fichier `FloraDesk.html`, puis sélectionner **Open with Live Server**. Si le fichier principal a été renommé `index.html`, ouvrir ce dernier.

Une connexion Internet est nécessaire pour accéder à l'API météo et aux bibliothèques chargées via CDN. Aucun serveur back-end ni clé API Open-Meteo n'est nécessaire pour ce projet pédagogique. Utiliser un serveur HTTP local plutôt que d'ouvrir directement le fichier HTML, afin de permettre le chargement du JSON avec `fetch()`.

## Planification du projet

Plan de réalisation sur cinq jours, selon le brief YouCode (du 30 novembre au 4 décembre 2026).

| Jour | Sprint | Tâches prévues |
| --- | --- | --- |
| Jour 1 — 30/11 | Sprint 1 | Initialisation Git/GitHub, tableau Jira, fichier JSON, structure HTML et interface responsive |
| Jours 2 et 3 — 01–02/12 | Sprint 2 | Chargement JSON, CRUD, validation Regex, badge de stock critique et KPIs |
| Jour 4 — 03/12 | Sprint 3 | API météo, gestion des erreurs et du chargement, recherche, filtrage et tri |
| Jour 5 — 04/12 | Finalisation | Tests, finitions responsive et accessibilité, rédaction du README |

## Scénarios de test

- Vérifier le chargement initial et les quatre indicateurs du tableau de bord.
- Tester un formulaire invalide, puis ajouter une plante valide.
- Modifier la quantité d'une plante à 4 et vérifier le badge de stock critique.
- Tester l'annulation et la confirmation d'une suppression.
- Combiner la recherche, le filtre par catégorie et le tri par prix.
- Rechercher une ville, puis simuler une erreur réseau.

## Captures d'écran

<!-- Ajouter les captures réelles de l'application dans un dossier screenshots/ puis décommenter les lignes suivantes. -->
<!-- ![Tableau de bord et météo](screenshots/dashboard.png) -->
<!-- ![Inventaire des plantes](screenshots/inventory.png) -->

## Limites et perspectives

Les données sont chargées depuis `plants.json` et les modifications sont gérées en mémoire pendant la session. Sans persistance supplémentaire, elles sont perdues au rechargement de la page.

Améliorations possibles : sauvegarde avec `localStorage`, export CSV et suivi des dates d'arrosage.

## Ressources

- [Documentation Open-Meteo](https://open-meteo.com/en/docs)
- [Documentation Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api)
- [Bootstrap](https://getbootstrap.com/)
- [SweetAlert2](https://sweetalert2.github.io/)

---
Taha Dakhama  — YouCode A1 | Promotion 2026–2027
