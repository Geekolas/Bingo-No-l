# Bingo du réveillon

**Jouer : https://geekolas.github.io/Bingo-Noel-reac/**

Bingo satirique des clichés entendus au repas de Noël. Chaque téléphone a sa grille de 16 phrases et garde son score localement, sans compte ni serveur.

- Case : 10, 20, 30 ou 50 points. Ligne, colonne ou diagonale : +50. Grille pleine : +200.
- Les phrases sont dans `FAMILIES`, dans `index.html`. On peut aussi en ajouter depuis l'appli.
- Dans `FAMILIES`, un tableau de phrases regroupe des variantes : une seule est tirée par grille.
- Essai local : `python3 -m http.server`, puis http://localhost:8000.
- L'installation et le mode hors ligne demandent un hébergement statique en HTTPS, ici GitHub Pages.
