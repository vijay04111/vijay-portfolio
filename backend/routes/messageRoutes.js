const express = require('express');
const router = express.Router();
const {
  createMessage,
  getAllMessages,
  validateMessage
} = require('../controllers/messageController');

router.post('/', validateMessage, createMessage);
router.get('/', getAllMessages); // For admin

module.exports = router;