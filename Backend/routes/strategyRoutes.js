const express = require('express');
const router = express.Router();
const { createStrategy } = require('../controllers/strategyController');
router.post('/', createStrategy);
module.exports = router;