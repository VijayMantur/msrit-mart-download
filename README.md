# MSRIT MART — Official Android APK Download Website

Official landing page for **MSRIT Mart** (*Your Campus. Your Marketplace.*), built for Ramaiah Institute of Technology students, Bengaluru.

## Configuration

All release metadata and URLs live in [`src/config/appConfig.js`](src/config/appConfig.js):

- `apkDownloadUrl` — Set your Google Drive (or hosted) APK download URL here (or via `VITE_APK_DOWNLOAD_URL` in Vercel). When empty, all 4 download buttons (Navbar, Hero, Download section, Footer) are disabled and show *"APK download will be available soon."*
- `websiteUrl` — Optional explicit public URL for QR code generation (or via `VITE_WEBSITE_URL`). When left empty on a deployed HTTPS domain (such as Vercel), the QR code automatically uses `window.location.origin`.
- `appVersion`, `apkFileSize`, `releaseDate`, `androidCompatibility` — Editable release metadata.

## App Screenshots

The 5 Android screenshots displayed in the App Preview section live in `src/assets/screenshots/`:

- `src/assets/screenshots/home.jpg`
- `src/assets/screenshots/categories.jpg`
- `src/assets/screenshots/sell-item.jpg`
- `src/assets/screenshots/student-profile.jpg`
- `src/assets/screenshots/app-launch.png`

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Push this repository to GitHub (or deploy directly using `npx vercel`).
2. In Vercel, import the project (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist` — preconfigured in `vercel.json`).
3. Deploy. Once live over HTTPS, the QR code in the Download section automatically encodes your deployed Vercel URL.
4. Configure your APK URL afterward either by:
   - Adding `VITE_APK_DOWNLOAD_URL` (and optionally `VITE_APK_FILE_SIZE`, `VITE_RELEASE_DATE`, `VITE_APP_VERSION`) in **Vercel → Project Settings → Environment Variables** and redeploying, **or**
   - Updating `apkDownloadUrl` directly in `src/config/appConfig.js` and pushing to trigger an automatic Vercel redeploy.
