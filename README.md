# AP Civilworks website

Static site, no build step. Upload the folder to any host (on Hostinger: `public_html`). `checks/` is for review only and does not need uploading.
To run it locally: `npx serve` in this folder (opening index.html directly will not work, browsers block modules on file://).

## Editing
- `data.js`: email, form key, founder name, projects, partners, testimonials, ongoing projects, services, awards. Edit text here.
  - `FORM_KEY`: Web3Forms access key for the enquiry address. While empty, the form opens the visitor's email app.
  - `ONGOING`, `TESTIMONIALS`: their sections and menu entries appear once the list has an entry.
  - `PHONE`, `GSTIN`, `HOURS`: shown only when filled in.
  - `LOGO_STONE`: `portoro` or `makrana` marble on the 3D logo.
  - `HALL`: the ten projects in the 3D hall.
- `img/<id>.jpg`: project photos. Replace a file with the same name to swap a photo.
- `img/clients/`: partner logos. `img/service/`: service photos. `img/awards/`, `img/tagore/`: galleries (`-s` is the small version).

## Colour themes
`?theme=0` to `?theme=4` shows a theme, `?preview` adds a picker. To lock one in, put `data-theme="1"` (to `4`) on the `<html>` tag in `index.html`.
All colours, including the 3D ones, are variables at the top of `style.css`.

## Code
- `stage.js`: all 3D scenes. `RUN` holds one function per scene, `LAY` the stone arrangements, `path([...])` the camera moves, `HOLD` the pauses between process stages.
- `ui.js`: menu, project index, partners, galleries, counters, enquiry form.
- `logo.js`: the logo outline, traced from the client's PNG. `checks/logo-overlay.png` compares the 3D shape with it.
