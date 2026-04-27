const express = require('express');
const cors = require('cors');
const assetsRoutes = require('./routes/assets');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/assets', assetsRoutes);

module.exports = app;