# Mo-Saik website

Plain HTML, CSS and JavaScript. Nothing to install or build.

Keep the folders `css`, `js`, `fonts` and `images` next to the `.html` files. Without them the pages show as bare text. Unzip first, then open `index.html`; when uploading, upload the folders too.

## Change the content

| What | Where |
|---|---|
| Artists, event dates, JazzXChess photos, email, social links | `js/content.js` |
| Page texts | the matching `.html` file |
| Colours and type | top of `css/style.css` |

- **Add an artist:** copy a block in `artists`, put a square photo in `images/artists/`, change `photo`.
- **Add a date:** copy a line in `events`. Past dates move to "Past dates" by themselves.
- **Remove the "Sample content" line:** set `sampleNote` to `""`.

## Before going live

1. Replace the sample artists, events, schedule and pictures.
2. Add the committee names in `about.html`.
3. Check the email address and social links in `js/content.js`.
4. Connect the contact form: create a form at a service such as Formspree and paste its address in `formEndpoint`. Until then the form opens the visitor's email app.

## Put it online

Upload the whole folder to any web host, or push it to GitHub and turn on Pages. The site must sit at the root of the domain for the 404 page to work.

## Colour rule

Maple (light wood) is Artist Discovery. Walnut (dark wood) is JazzXChess. Mahogany and honey are for actions. Keeping to this is what makes the two activities easy to tell apart.

Fonts: Gabarito and Instrument Sans (SIL Open Font License), served from `fonts/`.

## Earlier French version

The folders `association/`, `artistes/`, `jazzxchess/`, `agenda/`, `contact/`, `contenu/` and `assets/` belong to the first French version of the site. The English pages do not use them or link to them.
