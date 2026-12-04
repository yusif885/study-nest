# Study Nest

A small, installable study and homework organizer. Study materials follow **Subject → Chapter → Part → Topic**. Tap a part to expand it and add topics. Notes, formulas, photos, and touch-drawn sketches are available inside topics. Chapters and parts can optionally be named. Use an item's more-options button or press and hold it to open its actions. Subject colors can be chosen freely.

The interface is available in English and Kurdish Badini (Arabic script), selectable in Settings. It opens in dark mode by default and supports light and system themes. Subject progress is the average of its chapters; each chapter's progress is based on its completed parts, or its own completion status when it has no parts. Completing a chapter marks its parts complete. Homework is grouped by due date, completed work can be expanded, and due dates are optional. Deletions can be undone briefly. Study data saves automatically to browser storage, with an IndexedDB recovery copy and a request for persistent storage where supported. Download backups before clearing browser data or changing devices.

The Badini interface uses locally bundled Noto Sans Arabic fonts; their SIL Open Font License is included in `fonts/OFL.txt`.

Browser storage belongs to a particular app address and browser profile. For a shared app, publish one HTTPS address and have everyone use that same address; data remains private to each person's device and does not sync between devices. Avoid distributing copies opened directly from `file://`, because browser storage for local files can be isolated or cleared independently.

New users see a short quick guide on their first visit. Open it again any time from **Settings → Help**.

Homework reminders use browser notifications while the app is open. Notifications after closing the app need an online push service, which is not configured in this local-only version.

## Put it on your iPhone

An iPhone needs a secure `https://` address to install a web app. This project is static, so you can host it with GitHub Pages:

1. Create a GitHub repository named `study-nest` and upload the files in this folder to its root. The app code contains no personal study data.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
3. Go back to **Settings → Pages** and wait for the message **“Your site is live at…”** near the top. Tap the `https://…github.io/…` link shown in that message. If it has not appeared yet, wait a minute and check again.
4. Tap **Share → Add to Home Screen → Add**. Open Study Nest from the new Home Screen icon at least once while online so offline support can be set up.

The app and your data are stored on your phone; they are not synced to an account. Formula pictures are resized on-device before saving. Use **Download a backup** before switching phones or clearing Safari website data. Use **Restore a backup** to bring a downloaded JSON backup back into the app.
