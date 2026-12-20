# PharmCare Admin Dashboard

## Run locally
1. Install Node.js (LTS).
2. Open this project folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.

## GitHub Pages
The Vite base path and GitHub Actions deployment workflow are configured for:
`https://damzytechx.github.io/PharmCare-Capstone-dashboard/`

In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.

## Current browser-only functionality
- Medicine inventory and price management are saved in local browser storage.
- Orders can be created, searched, filtered and moved through statuses; they are saved in local browser storage.
- Help & Support includes searchable FAQs and a support request form. Requests are saved locally and are not sent to a support team until a backend/email service is connected.
- These records do not sync between browsers, devices or pharmacy staff accounts until the backend is connected.
