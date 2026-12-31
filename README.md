# Crypto Tracker
[Open the INR tracker](https://vikaspandayrk-cell.github.io/crypto-tracker-app/)

Search by coin or symbol. This React dashboard uses CoinGecko and falls back to a smaller Coinbase price list. When both are offline, only names and symbols are shown.

Use `npm ci` and `npm start` for development. Run `node build-pages.cjs` after editing the components and commit the generated site folder. The Pages build uses the existing React 17 runtime and the same components as the development app. The script expects the current single-line imports and default function exports. A standard React production build is also available with `npm run build`.
