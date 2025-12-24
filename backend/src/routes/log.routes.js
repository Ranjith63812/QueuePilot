const express = require('express');
const router = express.Router();
const { getLogsByFormId } = require('../controllers/log.controller');

router.get('/:formId', getLogsByFormId);

module.exports = router;
