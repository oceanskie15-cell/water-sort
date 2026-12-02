// Fills the AdMob settings and privacy-policy link into www/index.html before the app is built.
//   MODE=release  -> uses your real rewarded ad unit (ADMOB_REWARDED_ID), testing OFF. Fails if IDs are missing or are Google test IDs.
//   anything else -> keeps Google's test ad unit and testing ON (safe for debug builds).
const fs = require('fs');
const f = 'www/index.html';
let s = fs.readFileSync(f, 'utf8');
const TEST_UNIT = 'ca-app-pub-3940256099942544/5224354917';
const TEST_APP = 'ca-app-pub-3940256099942544~3347511713';
const release = process.env.MODE === 'release';
const policy = process.env.PRIVACY_URL || '__PRIVACY_URL__';

let testing = true, unit = TEST_UNIT;
if (release) {
  const app = process.env.ADMOB_APP_ID || '', u = process.env.ADMOB_REWARDED_ID || '';
  const fail = m => { console.error('RELEASE BUILD STOPPED: ' + m); process.exit(1); };
  if (!/^ca-app-pub-\d{16}~\d{10}$/.test(app) || app === TEST_APP) fail('secret ADMOB_APP_ID must be your real AdMob App ID (looks like ca-app-pub-1234567890123456~1234567890).');
  if (!/^ca-app-pub-\d{16}\/\d{10}$/.test(u) || u === TEST_UNIT) fail('secret ADMOB_REWARDED_ID must be your real Rewarded ad unit ID (looks like ca-app-pub-1234567890123456/1234567890).');
  if (app.split('~')[0] !== u.split('/')[0]) fail('App ID and ad unit ID belong to different AdMob publisher accounts.');
  if (!/^https:\/\//.test(policy)) fail('PRIVACY_URL is missing.');
  testing = false; unit = u;
}
const re = /const ADS=\{[^}]*\};/;
if (!re.test(s)) { console.error('ADS config line not found in www/index.html'); process.exit(1); }
s = s.replace(re, `const ADS={testing:${testing},rewardedId:'${unit}',privacyUrl:'${policy}'};`);
fs.writeFileSync(f, s);
console.log(`Ads configured: ${release ? 'RELEASE (live ads)' : 'DEBUG (test ads)'}, policy link: ${policy}`);
