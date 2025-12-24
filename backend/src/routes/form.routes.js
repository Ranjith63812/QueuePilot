const express = require('express');
const router = express.Router();

const {
  createForm,
  getForms,
} = require('../controllers/form.controller');

// GET all forms
router.get('/', getForms);

const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `upload_${Date.now()}_${file.originalname}`);
  },
});

const upload = multer({ storage });

// CREATE new form task
router.post('/', upload.single('attachment'), createForm);

module.exports = router;
