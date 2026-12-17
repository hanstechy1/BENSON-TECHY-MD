'use strict';

const express = require('express');

const app = express();
const port = Number(process.env.PORT) || 3000;

app.get('/', (_req, res) => {
  res.json({
    name: 'BENSON TECHY MD',
    status: 'running'
  });
});

app.listen(port, () => {
  console.log(`BENSON TECHY MD listening on port ${port}`);
});
