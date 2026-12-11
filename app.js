// my-first-server/app.js
const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('<h1>Hello from my first server! I <3 Emma Watson</h1><p><a href="/about">About this page</a></p><p><a href="/my-favorite">My favorite thing</a></p>');
});

app.get('/about', (req, res) => {
  res.send('<h1>About</h1><p>I built this in Workshop 13.1.</p><p><a href="/">Back home</a></p>');
});

app.get('/my-favorite', (req, res) => {
  res.send(
    '<h1>My Favorite: Persona 5</h1>' +
      '<p>Sumire Yoshizawa</p>' +
      '<p><a href="/">Back home</a></p>'
  );
});

app.listen(PORT, () => {
  console.log('Server running at http://localhost:' + PORT);
});