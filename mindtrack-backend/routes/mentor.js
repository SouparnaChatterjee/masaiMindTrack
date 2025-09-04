
const express = require('express');
const router = express.Router();
const { getAnonymizedEntries } = require('../controllers/mentorController');

router.get('/entries', getAnonymizedEntries);

module.exports = router;

