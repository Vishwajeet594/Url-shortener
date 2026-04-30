const express = require('express');

const {
  createShortUrl,
  getUrlStats
} = require('../controllers/urlController');

const router = express.Router();

router.post('/shorten', createShortUrl);
router.get('/url/:shortCode', getUrlStats);

module.exports = router;
