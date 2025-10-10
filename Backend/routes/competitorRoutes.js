const express = require('express');
const router = express.Router();
const { getCompetitorData } = require('../controllers/competitorController');
router.get('/', getCompetitorData);
module.exports = router;