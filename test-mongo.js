#!/usr/bin/env node
const mongoose = require('mongoose');

const TIMEOUT = 5000;
const TIMER = setTimeout(() => {
  console.error('TIMEOUT: MongoDB did not respond in 5 seconds');
  process.exit(1);
}, TIMEOUT);

mongoose.connect('mongodb://127.0.0.1:27017/refaccionaria_gallegos', {
  serverSelectionTimeoutMS: 3000,
  socketTimeoutMS: 3000,
})
  .then(() => {
    clearTimeout(TIMER);
    console.log('✅ MongoDB conectado');
    mongoose.disconnect().then(() => process.exit(0));
  })
  .catch(err => {
    clearTimeout(TIMER);
    console.error('❌ Error:', err.message);
    process.exit(1);
  });