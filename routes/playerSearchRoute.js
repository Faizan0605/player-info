const express = require('express');
const playerSearchController = require('../controllers/playerSearchController');

const router = express.Router();

router.get('/search', playerSearchController.searchPlayer);

module.exports = router;    
