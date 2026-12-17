Drawspace - installable app
===========================
Files: index.html, service-worker.js, version.json, manifest.webmanifest, icons/

RUN / INSTALL
- Service workers and installing as an app need https:// (or http://localhost). They do NOT work from file://.
- Host this folder (e.g. GitHub Pages), open the URL in Chrome/Edge, then use "Install Drawspace"
  (address bar icon or browser menu). On iPhone/iPad: Share > Add to Home Screen.
- Quick local test: run "python3 -m http.server 8000" in this folder, open http://localhost:8000

PUBLISHING AN UPDATE (all manual)
1. Edit the app (index.html).
2. Increase "version" in version.json (1 -> 2 -> 3 ...).
3. Change CACHE_VERSION at the top of service-worker.js (v1 -> v2 -> v3 ...). The browser only
   installs a new service worker when service-worker.js itself changes.
4. Publish. Users see the "A new version is available" banner within about 60 seconds and choose Update Now.

Your diagrams live in the browser's IndexedDB; updates never touch them. Use Backup regularly.
