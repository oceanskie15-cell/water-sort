// Run after "npx cap add android". Adds the AdMob app ID and raises minSdk (AdMob needs 23+).
const fs = require('fs');
const APP_ID = process.env.ADMOB_APP_ID || 'ca-app-pub-3940256099942544~3347511713'; // Google test app ID

const manifest = 'android/app/src/main/AndroidManifest.xml';
let m = fs.readFileSync(manifest, 'utf8');
if (!m.includes('permission.AD_ID')) {
  // Needed on Android 13+ so AdMob can read the advertising ID. Declared in Play Console as "uses advertising ID".
  m = m.replace('<application', '<uses-permission android:name="com.google.android.gms.permission.AD_ID"/>\n    <application');
}
if (!m.includes('APPLICATION_ID')) {
  m = m.replace('</application>',
    `    <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="${APP_ID}"/>\n    </application>`);
  fs.writeFileSync(manifest, m);
}

const vars = 'android/variables.gradle';
let v = fs.readFileSync(vars, 'utf8');
v = v.replace(/minSdkVersion\s*=\s*\d+/, 'minSdkVersion = 24');
fs.writeFileSync(vars, v);
console.log('Android project patched. AdMob app ID:', APP_ID);
