# PharmCare Admin Dashboard

## Medicine management added
- Medicine inventory with search and category filtering
- Add and edit medicine details
- Update selling prices
- Update stock quantities
- Remove medicines with a confirmation prompt
- Dashboard stock, low-stock and expiry summaries
- Currency follows the NGN/USD preference saved in Settings

## Data storage
Medicine records are saved in this browser using localStorage so that changes remain after a refresh on the same browser/device. This is not a backend connection or shared pharmacy database. A backend/API will be needed for secure multi-user storage and synchronization.

## Run locally
1. Open this folder in VS Code.
2. Open the terminal in the project folder.
3. Run `npm install`.
4. Run `npm run dev`.
