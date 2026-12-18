# Forkful

A food delivery web app with a live 3D hero (Three.js), restaurant browsing, search and filters, cart, demo checkout and order tracking.

Live: https://sgurivilli.github.io/forkful/

Single-file site: everything lives in `index.html`. Restaurants, dishes and prices are sample content; checkout is a demo and takes no payment.

## Run it as an iPhone app

The `ios/` folder is a Capacitor project (Swift Package Manager, no CocoaPods). You need a Mac with Xcode and Node 20 or later.

```bash
git clone https://github.com/sgurivilli/forkful.git
cd forkful
npm install
npm run ios
```

`npm run ios` builds `www/`, syncs it into the Xcode project and opens Xcode. In Xcode, select the **App** target, open **Signing & Capabilities**, choose your Apple ID as the team, pick a simulator or your iPhone, and press Run.

After editing `index.html`, run `npm run ios` again to push the changes into the app.
