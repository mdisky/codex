# Photo Resizer in KB – Compress & Resize Image

React Native CLI Android app for exact-KB image compression and resize, fully offline.

## Highlights
- Offline-only processing (no server upload)
- Single and batch resize flows
- Iterative compression (10 cycles max) to reach target KB
- Govt-form quick presets (50KB, 100KB, 200KB, passport, signature)
- History (last 30 items) with share/delete
- AdMob (banner + interstitial) in free mode
- One-time IAP unlock (`photo_resizer_pro_unlock`) for Pro

## Tech Stack
- React Native CLI (no Expo)
- Native modules: image picker, image resizer, file system
- React Navigation (Native Stack)
- AsyncStorage for local history

## Android release readiness
- App name configured: `Photo Resizer in KB – Compress & Resize Image`
- Target SDK 35 / Compile SDK 35 (see gradle snippet)
- Scoped storage-friendly media permissions
- Proguard + resource shrink enabled for release
- Debug logs can be stripped with Babel `transform-remove-console` for production if needed

## Setup
```bash
npm install
npm run android
```

## Play Store build
```bash
cd android
./gradlew clean bundleRelease
```

Output: `android/app/build/outputs/bundle/release/app-release.aab`

## Required config before publishing
1. Replace AdMob unit IDs in `src/services/adService.ts`.
2. Configure Google Play Billing in `src/services/premiumService.ts`.
3. Add signing config in `android/gradle.properties` and `android/app/build.gradle`.
4. Replace launcher icons and screenshots.

## Troubleshooting: "Binary files are not supported" during PR creation
Some PR tools (including API-based PR summarizers) reject binary files in the patch body.

If you hit this error:
1. Remove binary files from the commit (for example PNG/JPG in `assets/`).
2. Commit only source/text files.
3. Upload binary assets separately (release asset storage) or in a follow-up manual GitHub web upload.

Quick fix commands:
```bash
git rm assets/*.png
git commit -m "Remove binary assets from PR patch"
```
