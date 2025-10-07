const express = require('express');
const router = express.Router();
const { registerUser, authUser, forgotPassword } = require('../controllers/userController');

router.post('/', registerUser);
router.post('/login', authUser);
router.post('/forgot-password', forgotPassword);

module.exports = router;