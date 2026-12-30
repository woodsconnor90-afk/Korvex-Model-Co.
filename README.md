# KORVEX MODEL CO. — MX Bikes storefront

## Run locally
1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal in the project folder.
4. Run `npm install`
5. Run `npm run dev`
6. Open the local URL printed by Vite.

## Add your Discord invite
Open `src/main.jsx` and set:
`const DISCORD_INVITE = 'https://discord.gg/rmZTwzxtbm';`

The supplied Korvex Discord invite is already configured.

All Discord buttons and the request flow use this setting.

## Product management
Click **ADMIN ACCESS** in the footer. You can add, edit, and delete catalog items. This starter stores edits in the current browser's localStorage, so changes are local to that browser and are not shared with visitors.

## Before public launch
This is a functional frontend starter. For a production public store, add hosted product storage, secure admin authentication, and a backend for order requests. Payments are intentionally not included.
