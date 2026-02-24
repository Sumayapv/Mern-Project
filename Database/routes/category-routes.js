const express = require('express');
const Category = require('../models/category-schema');
const router = express.Router();

router.post('/category', async (req, res) => {
  try {
    const { body } = req;
    const dbResponse = await Category.create(body);
    return res.status(201).json({ message: 'category added successfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});
router.get('/category', async (req, res) => {
  try {
    const dbResponse = await Category.find();
    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});
module.exports = router;
