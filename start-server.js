#!/usr/bin/env node
const net = require('net');
const fs = require('fs');

fs.writeFileSync('/tmp/server.log', 'Starting server.js...\n');

try {
  const express = require('express');
  const mongoose = require('mongoose');
  const cors = require('cors');

  fs.appendFileSync('/tmp/server.log', 'Modules loaded OK\n');

  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));
  app.use(express.static('public'));

  fs.appendFileSync('/tmp/server.log', 'Express configured\n');

  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/refaccionaria_gallegos';

  mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 })
    .then(() => {
      fs.appendFileSync('/tmp/server.log', 'MongoDB connected\n');
      console.log('✅ Conectado a MongoDB');
    })
    .catch(err => {
      fs.appendFileSync('/tmp/server.log', 'MongoDB ERROR: ' + err.message + '\n');
      console.error('❌ Error de conexión:', err.message);
    });

  app.get('/health', (req, res) => res.json({ status: 'ok' }));

  const PORT = 3000;
  const server = app.listen(PORT, () => {
    fs.appendFileSync('/tmp/server.log', `Server started on port ${PORT}\n`);
    console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  });

} catch (err) {
  fs.appendFileSync('/tmp/server.log', 'FATAL: ' + err.message + '\n');
  console.error('FATAL:', err.message);
  process.exit(1);
}