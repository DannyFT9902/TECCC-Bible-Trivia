# Bible Trivia on phones and laptops

The GitHub project is set up as one installable Progressive Web App (PWA). It uses the same Firebase multiplayer game on Android, iPhone, Mac, and Windows.

## Publish the update

These files belong at the root of the GitHub Pages site: `index.html`, `bible-trivia-divine-edition.html`, `manifest.webmanifest`, `service-worker.js`, and the three `bible-trivia-icon` files. After the changes are merged into the branch GitHub Pages publishes, open the HTTPS site to load the app.

## Install on a phone

- **Android:** Open the HTTPS site in Chrome and choose **Install app** when it appears, or use the browser menu and choose **Install app** / **Add to Home screen**.
- **iPhone:** Open the HTTPS site in Safari, tap **Share**, then **Add to Home Screen**.

## Install on a laptop

Open the HTTPS site in Chrome or Edge, choose **Install app** from the address bar or browser menu, then pin it to the dock or taskbar if you like.

The service worker keeps the app shell available for launch after the first visit. Live multiplayer and Firebase sign-in still need an internet connection.
