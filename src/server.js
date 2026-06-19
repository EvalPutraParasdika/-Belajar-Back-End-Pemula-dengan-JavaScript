const express = require('express');
const routes = require('./routes');

const app = express();

app.use(express.json());

app.use(routes);

app.listen(9000, () => {
  console.log('Server berjalan pada port 9000');
});