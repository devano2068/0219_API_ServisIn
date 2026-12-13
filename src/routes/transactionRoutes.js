const express = require('express');
const router = express.Router();
const transaction = require('../controllers/transactionController');
const verifyToken = require('../middlewares/auth');
const role = require('../middlewares/role');

router.get('/', verifyToken, transaction.getAll);
router.get('/:id', verifyToken, transaction.getById);
router.patch('/:id/verify', verifyToken, role('ADMIN'), transaction.verify);

module.exports = router;