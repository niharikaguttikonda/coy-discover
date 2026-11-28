# Coy – Discover tab (SDE Intern assignment)

A mobile-first swipe-based "Discover" tab with a blank "Home" tab, built as a standalone app.

**Stack:** React (Vite) · Node.js + Express · JSON-file database (`server/db.json`, auto-created on first run)

## Run it

```bash
npm run install:all     # installs server + client dependencies
npm run server          # terminal 1 -> API on http://localhost:3001
npm run client          # terminal 2 -> app on http://localhost:5173
```

Open http://localhost:5173 (use your browser's mobile view for drag gestures).

## API

| Method | Route     | What it does |
|--------|-----------|--------------|
| GET    | `/feed`   | Profiles the user has not swiped on yet |
| POST   | `/swipe`  | Body `{ profileId, action: "like" \| "pass" }` → `{ match: boolean, profile? }` |
| GET    | `/matches`| Mutual matches only |
| POST   | `/reset`  | Demo helper: clears swipes and matches |

## Design decisions

- **Privacy (Coy's core promise):** which profiles liked the user is stored in `likedMe` on the server and is never included in any API response. A match is only reported after the user likes someone who already liked them.
- **Swiped profiles never return:** every swipe (like or pass) is saved to the database and filtered out of `/feed`. Swiping the same profile twice returns `409`.
- **Persistence:** swipes and matches live in `server/db.json`, so they survive reloads and restarts.
- **Seed data:** 36 profiles; every 3rd one (ids 3, 6, 9 …) has already liked the user, so those produce a match when liked.
- **Logic is separated from HTTP** (`server/store.js`), and covered by `npm test --prefix server`.

## Demo script

1. Like profiles 1 and 2 → no match. 2. Like profile 3 (Vihaan) → "It's a match!". 3. Open Matches tab. 4. Reload → nothing reappears. 5. Swipe through all 36 → empty state. 6. `POST /reset` to start over.
