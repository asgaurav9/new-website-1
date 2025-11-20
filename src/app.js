const express = require('express');
const path = require('path');
require('dotenv').config();

const db = require('./db');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Routes
app.use('/', routes);

// Initialize DB and start server
const start = async () => {
    try {
        await db.init();
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Failed to start application:', err);
        process.exit(1);
    }
};

start();