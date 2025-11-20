const express = require('express');
const path = require('path');
const router = express.Router();
const { getUsers, createUser } = require('../controllers');

// serve static index
router.get('/', (req, res) => res.sendFile(path.join(__dirname, '..', 'public', 'index.html')));

// Route to get all users
router.get('/users', getUsers);

// Route to create a new user
router.post('/users', createUser);

module.exports = router;