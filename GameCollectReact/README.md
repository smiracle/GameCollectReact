## Video Game Price Lookup

This android app takes static video game price data in JSON form and renders the data in the way that is easy to search and filter. It also has a quiz feature for easier memorization of prices and can display game data at random.

![Android App Main Menu](./screenshots/Screenshot1.png)
![RandomGameVisualization](./screenshots/Screenshot2.png)
![](./screenshots/Screenshot3.png)
![](./screenshots/Screenshot4.png)
![](./screenshots/Screenshot5.png)
![](./screenshots/Screenshot6.png)

All commands need to be run from within the GameCollectReact directory inside of the root repository.

## Running the app locally in emulator

```bash
npx react-native run-android
```

## Building an APK for use on Android

Run keytool command to generate the signing key (only need to do this once, not for repeated releases):

```bash
keytool -genkeypair -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

Generate apk file for android devices:
First, bundle the release version of the app:

```bash
cd android && ./gradlew bundleRelease
```

Next, build the APK with the following command:

```bash
./gradlew assembleRelease
```

This generates the APK named app-release.apk in android/app/build/outputs/apk/release/.

### Unblock images

```bash
Get-ChildItem -Path . -Recurse | Unblock-File
```

Disclaimer: This app is proof-of-concept for personal use only and not intended for distribution or commercial profit.
