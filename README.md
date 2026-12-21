# AP Civilworks website

Static site, no build step. Upload the folder to any host (on Hostinger: `public_html`).
To run it locally: `npx serve` in this folder (opening index.html directly will not work, browsers block modules on file://).

- `data.js`: phone number, projects, clients, services, stones. Edit text here.
- `img/<id>.jpg`: project photos. Replace a file with the same name to swap a photo.
- `HALL` in `data.js`: the ten projects in the 3D hall.
- `stage.js`: all 3D scenes. `RUN` holds one function per scene, `LAY` the stone arrangements, `path([...])` the camera moves.
- `ui.js`: menu, project index, client wall, floor designer, enquiry form.
- `style.css`: layout and colours.
