const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

router.post('/add', userController.addEntries);
router.get('/get',userController.getEntry);
router.put('/update/:id', userController.updateEntry);
router.delete('/delete/:id', userController.deleteEntry);

module.exports = router;
