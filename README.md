# Mo-Saik

Site de l'association Mo-Saik : découverte d'artistes émergents et soirées JazzXChess.
HTML, CSS et JavaScript simples. Rien à installer, rien à compiler.

## Modifier le contenu

| Pour changer | Ouvrir |
|---|---|
| E-mail, lieu, réseaux sociaux | `contenu/infos.js` |
| Les artistes | `contenu/artistes.js` |
| Les dates et les photos d'ambiance | `contenu/evenements.js` |
| Les photos | les déposer dans `contenu/photos/` |
| Les textes d'une page | le fichier `index.html` du dossier de la page |

Sur GitHub : ouvrez le fichier, cliquez sur le crayon, modifiez, puis « Commit changes ».
Gardez les guillemets et les virgules en place.

Les artistes et dates marqués `exemple: true` sont inventés. Remplacez-les avant la mise en ligne.
Photos conseillées : carrées, 1200 pixels de côté, moins de 300 Ko.

## Pages

`index.html` (accueil), `association/`, `artistes/`, `jazzxchess/`, `agenda/`, `contact/`

Le menu et le pied de page sont répétés dans chaque page : un changement de menu se fait dans les six fichiers.

## Formulaire de contact

Par défaut, il ouvre la messagerie du visiteur. Pour recevoir les messages directement, créez un formulaire chez un service comme Formspree et collez son adresse dans `formulaire`, dans `contenu/infos.js`.

## Voir le site en local

    python3 -m http.server

Puis ouvrir http://localhost:8000.

## Mettre en ligne

Copier tout le contenu du dépôt à la racine web de l'hébergement.

Polices : Gabarito et Instrument Sans, licence SIL Open Font License 1.1 (textes dans `assets/fonts/`).
