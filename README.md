# K.K.Restaurant Website

A responsive restaurant website with a React 18/Vite frontend and a separate Node.js/MongoDB backend.

## Run locally

Requires Node.js 20.19 or newer for the MongoDB Node.js driver.

1. In `backend/`, install dependencies with `npm install`.
2. Configure `backend/.env` with `MONGODB_URI`. The API uses the `kkrestaurant` database by default; set `MONGODB_DB` to change it.
3. Start the API from `backend/` with `npm run dev` (port 3001).
4. In another terminal, install dependencies from `frontend/` with `npm install`, then run `npm run dev` and open the Vite URL (usually http://localhost:5173). For a separately hosted API, set `VITE_API_BASE_URL` in `frontend/.env` to its origin.

The reservation form offers two-hour booking slots from 7:30 AM through 9:30 PM, before the 10:30 PM closing time. The API validates each request and atomically limits each date/time slot to 20 tables in the MongoDB `reservations` collection. Keep `backend/.env` private and never place the MongoDB connection string in frontend code. For separate production hosts, set `VITE_API_BASE_URL` in the frontend to the backend origin and set `FRONTEND_ORIGIN` in the backend to the frontend origin.

For production, build the frontend from `frontend/` with `npm run build` and run the API from `backend/` with `npm start`. Set `PORT` if the API should listen on a port other than 3001.

## Menu photos and credits

- The menu now has 12 dishes. Edit them in `frontend/src/data/siteData.js` (`menuItems`).
- The chicken biryani photo is your own file in `frontend/public/images/`.
- The six newest dishes use free-licensed photos from Wikimedia Commons through the `commons('File_name.jpg')` helper in `siteData.js`. Each photo has its own Creative Commons licence, so check the licence on its Commons file page before commercial use, or replace them with your own photos (put the file in `frontend/public/images/` and use `'/images/your-photo.jpg'`).
- A short credit line is shown under the menu. Remove it if you replace all photos.

## Frontend styling

The palette is taken from the logo: chocolate plaque, saffron lettering, gold trim and leaf green (tokens at the top of `frontend/src/styles/base.css`). Headings use Fraunces, body text uses Karla. Shared layout is in `layout.css`; each page section is in `sections.css`, in page order. The strip under the hero reads its dish names from `menuItems`.

## Customise the site

- Restaurant details, menu items, gallery images and guest reviews live in `frontend/src/data/siteData.js`.
- Your chicken biryani photo is stored at `frontend/public/images/chicken-biryani.jpg`.
- The reservation API is in `backend/server/index.js`.
