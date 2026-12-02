// Release builds only: signs the app with your keystore and sets an increasing versionCode.
const fs = require('fs');
const f = 'android/app/build.gradle';
let g = fs.readFileSync(f, 'utf8');
g = g.replace(/versionCode\s+\d+/, `versionCode ${process.env.GITHUB_RUN_NUMBER || '1'}`);
if (!g.includes('signingConfigs')) {
  g = g.replace(/(\n\s*)buildTypes\s*\{/, `$1signingConfigs {
        release {
            storeFile file("release.keystore")
            storePassword System.getenv("KEYSTORE_PASSWORD")
            keyAlias System.getenv("KEY_ALIAS")
            keyPassword System.getenv("KEY_PASSWORD")
        }
    }
    buildTypes {`);
  g = g.replace(/release\s*\{(\s*)minifyEnabled/, 'release {$1signingConfig signingConfigs.release\n            minifyEnabled');
}
fs.writeFileSync(f, g);
console.log('Signing configured.');
