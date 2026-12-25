# Adam Learns to Read (אדם לומד לקרוא)

An app that teaches the letters of the Hebrew alphabet, for Android and iOS.
This is a React Native rewrite of the
[original Java Android app](https://github.com/amaliaman/AdamReading) from 2018.

## Development

```sh
npm install
npm start          # then open on a phone or simulator
npm run typecheck
npm test
```

The `ios/` and `android/` folders are generated from `app.json` by Expo and are not committed.

## Building an installable app

On your own machine:

```sh
npx expo run:android --variant release              # needs the Android SDK
npx expo run:ios --configuration Release --device   # needs a Mac with Xcode
```

Or in Expo's cloud, with a free Expo account:

```sh
npx eas-cli@latest build -p android --profile preview   # an .apk to install directly
npx eas-cli@latest build -p ios --profile preview       # needs an Apple Developer account
npx eas-cli@latest build --profile production           # for the app stores
```

## Structure

- `src/app/` – screens: the alphabet grid and the swipeable letter pages
- `src/components/` – UI building blocks
- `src/data/` – letters, example words and icon artwork

The app is always laid out right to left, whatever the phone's language. Automatic mirroring is
turned off in `app.json`, so components use `row-reverse` and right alignment explicitly.

## Credits

Icons made by [Freepik](https://www.flaticon.com/authors/freepik) from
[www.flaticon.com](https://www.flaticon.com/). The font is Rubik.
