const express = require('express');
const multer = require('multer');
const uniqid = require('uniqid');
const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/image/');
  },
  filename: (req, file, cb) => {
    const filename = file.originalname.replaceAll(' ', '-');
    cb(null, `${uniqid()}-${file.originalname}`);
  },
});
const upload = multer({ storage: storage });
router.post('/image', upload.array('avatar'), (req, res) => {
  const fileUrls = req.files.map(
    file => `http://localhost:8000/image/${file.filename}`
  );
  res.status(201).json({
    message: 'Image Uploaded',
    urls: fileUrls,
  });
});

module.exports = router;
