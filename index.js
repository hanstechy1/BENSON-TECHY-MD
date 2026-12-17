'use strict';

const express = require('express');
const path = require('path');

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.listen(port, () => {
  console.log(`BENSON TECHY MD listening on port ${port}`);
});
