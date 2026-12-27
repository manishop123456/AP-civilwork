# APCIVILWORKS website

Static site: Home, About Us, Services, Process, Completed Projects, Ongoing Projects, Clients, Contact, Privacy Policy and Terms. Upload the folder to any host (on Hostinger: `public_html`). `checks/`, `src/` and `build.mjs` do not need uploading.

## Pages
The root `.html` files are generated (`portfolio.html` and `partners.html` only forward old links). Edit `src/layout.html` (header, menu, footer, shared head) or `src/pages/<page>.html`, then run `node build.mjs`. The menu, its About and Services dropdowns and the footer links are written by `build.mjs` (the `PAGES` list).
To run it locally: `npx serve` in this folder (opening index.html directly will not work, browsers block modules on file://).

## Editing
- `data.js`: all the content. Edit text here.
  - `WHATSAPP`: the number the enquiry form opens (country code first). `EMAIL`, `FOUNDER`.
  - `PROJECTS`: completed projects, in the order of the company profile. The 3D hall follows it. `ONGOING`: ongoing projects.
  - `NO_PHOTO`: projects shown with a marble name tile until a clean photo arrives.
  - `CLIENTS`, `SERVICES`, `AWARDS`, `TEAM_PHOTOS`, `SITE_PHOTOS`. `TESTIMONIALS`: its section appears once the list has an entry.
- The numbers on Home and About Us (120+, 34+) are in `COUNTS` in `build.mjs`. Ongoing projects and clients are counted from `data.js`: run `node build.mjs` after changing those lists.
- `img/<id>.jpg`: project photos. `img/team/`, `img/sites/`: WebP, 1800 px max. Replace a file with the same name to swap a photo.
- `img/clients/`: partner logos. `img/service/`: service photos. `img/awards/`, `img/tagore/`: galleries (`-s` is the small version).

## Colour themes
`?theme=0` to `?theme=4` shows a theme, `?preview` adds a picker. To lock one in, put `data-theme="1"` (to `4`) on the `<html>` tag in `src/layout.html` and rebuild.
All colours, including the 3D ones, are variables at the top of `style.css`.

## Code
- `app.js`: start-up; loads the 3D after first paint. `router.js`: page changes without reloading, so the one 3D canvas stays (stone-tile transition, back/forward).
- `timing.js`: services timing (build, hold, photo, hold, leave) shared by the 3D and the text.
- `stage.js`: all 3D scenes. `RUN` holds one function per scene, `LAY` the stone arrangements, `path([...])` the camera moves, `HOLD` the pauses between process stages.
- `ui.js`: menu, project index, partners, galleries, counters, enquiry form.
- `logo.js`: the logo outline, traced from the client's PNG. `checks/logo-overlay.png` compares the 3D shape with it.
