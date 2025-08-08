const express = require('express');
const { register, login, logout } = require('../controllers/user.controller');

const router = express.Router(); // ✅ Uppercase R

router.post('/register', register);
router.post('/login', login);
router.get('/logout', logout);

module.exports = router; // ✅ CommonJS export
