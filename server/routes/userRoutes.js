const express = require('express');
const router = express.Router();
const userController = require('../Controller/userController.js')

router.post('/login', userController.userlogin)
router.post('/register', userController.userRegister)

module.exports = router;