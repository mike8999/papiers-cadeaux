# Papiers cadeaux – So Caval

Planning de l'emballage des cadeaux en magasin : on glisse les noms de l'équipe dans les cases (jour × créneau × magasin).
Même famille que « Répartition des postes ».

- Appli : https://mike8999.github.io/papiers-cadeaux/
- Données partagées par un serveur Google Apps Script (`serveur-apps-script.gs`), adresse dans `api.js`.
- Modifier `source.html`, puis `python3 build.py` (esbuild 0.24) génère `index.html` compatible anciens Safari.
- Avant chaque modification : copier le dossier de l'appli en `papiers-cadeaux-vN` (anciennes versions) et l'indiquer ici.

## Versions
- v5 (17/12/2026) : vue bénévole (« Qui es-tu ? », « Je m'inscris », Mes créneaux, retrait confirmé), accès organisateur par le code, agenda Google / iPhone-Outlook (un ou tous les créneaux, suivi des envois), filtre Tout afficher / Libres seulement, jours passés repliés, message d'accueil repliable. Actuelle.
- v4 (17/12/2026) : réorganisation de l'équipe dans ✏️ (▲ ▼ et tri A → Z). Conservée dans papiers-cadeaux-v4/ (mode essai).
- v3 (17/12/2026) : nombre de personnes réglable par créneau (✏️ > Créneaux ouverts), le bloc Équipe ne bouge plus pendant le glisser, noms plus compacts. Conservée dans papiers-cadeaux-v3/ (mode essai).
- v2 (17/12/2026) : fond papier kraft + ruban rouge, appel aux bénévoles modifiable (jours vitrine Caval Jump, places Maison du Monde), créneaux fermables, affichage tablette/ordinateur sur 2 colonnes. Conservée dans papiers-cadeaux-v2/ (mode essai).
- v1 (10/12/2026) : première version, reprise du fichier « Tableaux horaires papiers cadeaux ». Conservée dans papiers-cadeaux-v1/ (mode essai, sans toucher au tableau partagé).
