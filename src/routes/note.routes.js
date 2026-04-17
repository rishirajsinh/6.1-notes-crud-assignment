const express = require('express');
const noteController = require('../controllers/note.controller');

const router = express.Router();

router.get('/', noteController.getNotes);
router.get('/:id', noteController.getNoteById);
router.put('/:id', noteController.replaceNote);
router.post('/bulk', noteController.createBulkNotes);
router.post('/', noteController.createNote);

module.exports = router;