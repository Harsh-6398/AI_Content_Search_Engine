const express = require('express');
const router = express.Router();
const { analyzeUrlOrContent } = require('../controllers/analyzeController');

router.post('/', analyzeUrlOrContent);

module.exports = router;
