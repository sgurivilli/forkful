# Forkful

A food delivery web app with a live 3D hero (Three.js), restaurant browsing, search and filters, cart, demo checkout and order tracking.

Live: https://sgurivilli.github.io/forkful/

- `index.html`: the website (desktop and mobile web)
- `app.html`: the iPhone app UI (tab bar, large titles, swipe-back, swipe-down sheets, haptics, dark mode). Preview in a browser: https://sgurivilli.github.io/forkful/app.html
 Restaurants, dishes and prices are sample content; checkout is a demo and takes no payment.

## Run it as an iPhone app

The `ios/` folder is a Capacitor project (Swift Package Manager, no CocoaPods). You need a Mac with Xcode and Node 20 or later.

```bash
git clone https://github.com/sgurivilli/forkful.git
cd forkful
npm install
npm run ios
```

`npm run ios` builds `www/` from `app.html`, syncs it into the Xcode project and opens Xcode. In Xcode, select the **App** target, open **Signing & Capabilities**, choose your Apple ID as the team, pick a simulator or your iPhone, and press Run.

After editing `app.html`, run `npm run ios` again to push the changes into the app.

Native plugins (Haptics, Status Bar, Splash Screen) are linked through Swift Package Manager. The app icon and launch screen live in `ios/App/App/Assets.xcassets`. The iPhone app is locked to portrait.
