# Study Nest

A small, installable study and homework organizer. Study materials follow **Subject → Chapter → Part → Topic**. Notes, formulas, and touch-drawn sketches are available inside topics. Use Edit mode to add, change, or remove content; normal reading stays uncluttered. Subject colors can be chosen freely.

The interface is available in English and Kurdish Badini (Arabic script), selectable in Settings. Progress counts chapters and their parts, each of which can be marked complete manually. In Edit mode, use the delete buttons beside subjects, chapters, parts, and homework. Settings groups language and appearance under Preferences, with backup and help under Data and help. All study and homework data stays on this device.

New users see a short quick guide on their first visit. Open it again any time from **Settings → Help**.

Homework reminders use browser notifications while the app is open. Notifications after closing the app need an online push service, which is not configured in this local-only version.

## Put it on your iPhone

An iPhone needs a secure `https://` address to install a web app. This project is static, so you can host it with GitHub Pages:

1. Create a GitHub repository named `study-nest` and upload the files in this folder to its root. The app code contains no personal study data.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
3. Go back to **Settings → Pages** and wait for the message **“Your site is live at…”** near the top. Tap the `https://…github.io/…` link shown in that message. If it has not appeared yet, wait a minute and check again.
4. Tap **Share → Add to Home Screen → Add**. Open Study Nest from the new Home Screen icon at least once while online so offline support can be set up.

The app and your data are stored on your phone; they are not synced to an account. Formula pictures are resized on-device before saving. Use **Download a backup** before switching phones or clearing Safari website data. Use **Restore a backup** to bring a downloaded JSON backup back into the app.
