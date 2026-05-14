const express = require('express');
const router = express.Router();
const groupController = require('../controllers/groupController');

router.post('/create', groupController.createGroup);
router.get('/alumni/:userId', groupController.getGroupsByAlumni);
router.post('/:groupId/message', groupController.sendMessageToGroup);
router.delete('/:groupId', groupController.deleteGroup);

module.exports = router;
