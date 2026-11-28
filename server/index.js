const express = require('express');
const cors = require('cors');
const store = require('./store');

const app = express();
app.use(cors());
app.use(express.json());

// Placeholder "photo": a neutral generated silhouette (no real people's photos).
app.get('/avatar/:id', (req, res) => {
  const hue = (Number(req.params.id) * 47) % 360;
  res.type('image/svg+xml').send(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue},70%,70%)"/><stop offset="1" stop-color="hsl(${(hue + 50) % 360},70%,45%)"/></linearGradient></defs><rect width="400" height="600" fill="url(#g)"/><circle cx="200" cy="230" r="80" fill="rgba(255,255,255,.55)"/><path d="M60 600C60 420 140 360 200 360S340 420 340 600Z" fill="rgba(255,255,255,.55)"/></svg>`
  );
});

app.get('/feed', (req, res) => res.json(store.getFeed()));

app.post('/swipe', (req, res) => {
  const { profileId, action } = req.body || {};
  res.json(store.swipe(Number(profileId), action));
});

app.get('/matches', (req, res) => res.json(store.getMatches()));

// Demo helper: wipes swipes/matches so you can show the flow again.
app.post('/reset', (req, res) => {
  store.reset();
  res.json({ ok: true });
});

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Coy Discover API on http://localhost:${PORT}`));