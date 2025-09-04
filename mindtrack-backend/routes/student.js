
const express = require('express');
const router = express.Router();
const { addEntry, getEntries } = require('../controllers/studentController');

router.post('/entry', addEntry);
router.get('/entries/:studentId', getEntries);

module.exports = router;

