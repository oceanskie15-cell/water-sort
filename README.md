# Water Sort - Puzzle Color (Android app)

A water sort puzzle game wrapped as an Android app with Google AdMob rewarded ads.
From level 3 a locked bottle appears. The player watches a rewarded ad to unlock it for that level only.
The game saves only the player's own level on their own phone. It has no server and no accounts.

## 1. Test build with GitHub (no Android Studio needed)
1. Create a GitHub repository and upload every file here (keep `.github` and `docs`).
2. Actions tab > "Build Android APK" runs on every push. Download `water-sort-puzzle-color-apk` and install `app-debug.apk`.

## 2. Put your name on it
- `capacitor.config.json`: change `appId` to your own, for example `com.yourname.watersort`. It cannot change after you publish.
- `docs/privacy-policy.html`: replace [YOUR NAME] and [YOUR EMAIL] (they appear in 2 places). The date is already set; update it when you change the policy.
- Turn on GitHub Pages (Settings > Pages > Deploy from branch > main, folder /docs). Your policy link will be
  `https://YOUR-USERNAME.github.io/YOUR-REPO/privacy-policy.html`. Play Console needs this link.

## 3. AdMob (earning money)
Debug builds (the "Build Android APK" workflow) always use Google's **test ads**, so you can test safely.
Release builds (the "Build signed release" workflow) use your **real** ads and stop with a clear error if the IDs are missing.

1. Create an AdMob account (admob.google.com) and add your Android app (use your real `appId`, see section 2).
2. Copy the **App ID** (`ca-app-pub-...~...`) into repository secret `ADMOB_APP_ID`.
3. Create a **Rewarded** ad unit. Copy its **Ad unit ID** (`ca-app-pub-.../...`) into repository secret `ADMOB_REWARDED_ID`.
4. In AdMob > Privacy & messaging, create and publish a **GDPR** message (and **US states** if you want), so the Google consent form shows in the EEA/UK.
5. Never tap your own live ads. Add your phone as a test device in AdMob (Settings > Test devices) if you test with a release build.
6. After the app is live on Google Play, link it in AdMob (Apps > your app > App settings > Link to store). If you have a developer website, put an `app-ads.txt` file on it (AdMob gives you the line).

No code edits are needed. `scripts/configure-ads.js` puts the IDs and your privacy-policy link into the app at build time.
The privacy-policy link is built automatically from your GitHub username and repository name, so turn on GitHub Pages (section 2).
The app has a **Privacy** button that opens the ad-choice dialog and the policy link.

Getting paid in India (check AdMob's Payments page for current rules):
verify identity, confirm your address (Google mails a PIN), add your Indian bank account, submit tax information
(Google asks for a US tax form such as W-8BEN with your PAN as the foreign tax ID), and reach the payment threshold.
Declare the income in your Indian tax return and ask a chartered accountant about GST and tax.

## 4. Signed release for Google Play
1. Make a keystore once on your computer and keep it safe (losing it means you cannot update the app):
   `keytool -genkeypair -v -keystore release.keystore -alias watersort -keyalg RSA -keysize 2048 -validity 10000`
2. Turn it into text: `base64 -w0 release.keystore` (on Mac: `base64 -i release.keystore`).
3. Add repository secrets: `KEYSTORE_BASE64` (that text), `KEYSTORE_PASSWORD`, `KEY_ALIAS` (watersort), `KEY_PASSWORD`.
4. Actions > "Build signed release" > Run workflow. Download `app-release.aab` and upload it in Play Console.
Do not commit the keystore file.

## 5. Google Play checklist
- One-time developer registration fee (US$25).
- If your personal developer account was created after 13 Nov 2023, Google requires a closed test with at least 12 real testers
  opted in for 14 continuous days before you can apply for production. Plan about three weeks.
- Fill in: privacy policy link, "contains ads" = yes, content rating, target audience.
- Data safety form (Play Console > App content), answer for the AdMob SDK:
  - Data collected and shared: **Device or other IDs** (advertising ID), **Approximate location** (from IP), **App info and performance** (diagnostics) and **Device info**. Purpose: **Advertising or marketing** and **Analytics**. Shared with Google (ad network). Mark collection as required (the ads cannot run without it).
  - Data encrypted in transit: yes. Users can request deletion: yes (by email).
- App content > **Advertising ID**: answer **Yes**, purpose **Advertising or marketing**. (The build already declares the `AD_ID` permission.)
- Add the policy link `https://YOUR-USERNAME.github.io/YOUR-REPO/privacy-policy.html` in Store listing and App content > Privacy policy.

## India privacy law (DPDP Act)
India's DPDP Rules were notified in Nov 2025. The notice and consent duties start on 13 May 2027, and consent-manager rules in Nov 2026.
This project already shows a clear consent screen, uses non-personalised ads if declined, collects no account data and names a contact
in the policy. Keep the contact email working. This is not legal advice.
