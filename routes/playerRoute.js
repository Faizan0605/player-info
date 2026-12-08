const express = require('express');
const playerController = require('../controllers/playerController');
const playerSearchController = require('../controllers/playerSearchController');


const router = express.Router();

router.post('/add', playerController.addPlayer);
router.get('/', playerController.getAllPlayer);
router.get('/search', playerSearchController.searchPlayer);
router.get('/:id', playerController.getPlayer);
router.put('/:id', playerController.updatePlayer);
router.delete('/:id', playerController.deletePlayer);


module.exports = router;
