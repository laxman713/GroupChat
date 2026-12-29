const express = require('express');
const signinRouter = require('../controllers/signinController');

const router = express.Router();


router.post('/api/signin',signinRouter);
module.exports = router;