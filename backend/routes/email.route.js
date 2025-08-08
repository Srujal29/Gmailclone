// email.route.js (as you provided previously)
const express = require('express');
const { createEmail, deleteEmail, getAllEmailById } = require('../controllers/email.controller'); // This import seems correct
const isAuthenticated = require('../middleware/isAuthenticated'); // <--- CHECK THIS FILE

const router = express.Router();

router.post('/create',isAuthenticated, createEmail); // <--- Line 9
router.delete('/:id',isAuthenticated, deleteEmail); // <--- Also check deleteEmail and isAuthenticated here
router.get('/getAllEmailById',isAuthenticated, getAllEmailById); // <--- Also check deleteEmail and isAuthenticated here

module.exports = router;