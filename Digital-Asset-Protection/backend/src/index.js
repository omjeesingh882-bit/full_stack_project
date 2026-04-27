const express = require('express');
const cors = require('cors');
const app = require('./app');

const PORT = process.env.PORT || 5000;

app.use(cors());

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});