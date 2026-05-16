'use strict';

const express = require('express');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

// Serve every file in this directory as a static asset.
// index.html is resolved automatically for the root path.
app.use(express.static(path.join(__dirname), {
  index: 'index.html',
  dotfiles: 'ignore',
}));

// Catch-all: any unknown route falls back to index.html.
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`[PornstarKitchen] Static server running on port ${PORT}`);
});
