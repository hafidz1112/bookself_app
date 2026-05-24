const express = require('express');
const router = require('./routes');

const app = express();
const PORT = 9000;

// Middleware untuk membaca JSON body request
app.use(express.json());

// Menggunakan routing yang telah didefinisikan
app.use(router);

app.listen(PORT, () => {
  console.log(`Server sedang berjalan pada http://localhost:${PORT}`);
});