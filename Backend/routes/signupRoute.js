const express = require('express');
const signupRouter = require('../controllers/signUpController');

const router = express.Router();


router.post('/api/signup',signupRouter);
module.exports = router;