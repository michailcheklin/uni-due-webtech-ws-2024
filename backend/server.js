const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 3000;
const DB_URI = 'mongodb://127.0.0.1:27017/mean-stack';

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect(DB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error(err));

// Basic route
app.get('/', (req, res) => {
    res.send({response:'MEAN Stack Backend is running'});
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
