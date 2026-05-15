const express = require('express');

const app = express();
app.get('/', (_req, res) => res.json({ ok: true }));

app.listen(process.env.PORT ? Number(process.env.PORT) : 3000, '0.0.0.0', () => {
  // eslint-disable-next-line no-console
  console.log('listening');
});
