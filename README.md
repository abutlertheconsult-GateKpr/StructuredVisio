# Drawspace - installable PWA

This folder is the website. Upload its contents (files at the top level) to any **https** host.
You can leave `README.md` out of the upload.

## Deploy

**Easiest, no account: Netlify Drop**
1. On a computer, open <https://app.netlify.com/drop>.
2. Unzip this file and drag the folder onto the page.
3. Open the https link it gives you **on your phone**.

**GitHub Pages (free)**
1. Create a repo and upload these files at the repo root.
2. Settings > Pages > Deploy from branch > `main` > `/ (root)`.
3. Open `https://<you>.github.io/<repo>/` on your phone.

## Install

- **Android Chrome:** menu (three dots) > Install app
- **iPhone Safari:** Share > Add to Home Screen
- **Desktop Chrome/Edge:** install icon in the address bar

## Publishing an update (all manual)

1. Edit `index.html`.
2. Raise `version` in `version.json`.
3. Change `CACHE_VERSION` in `service-worker.js`.
4. Re-upload. Users see "A new version is available" within about 60 seconds and tap **Update Now**.

## Notes

- Diagrams are stored in the browser (IndexedDB). Updates never touch them. Use **Backup** regularly.
- Service workers and installing do not work from `file://`; use https or `http://localhost`.
