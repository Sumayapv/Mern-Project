const express = require('express');
const User = require('../models/user-schema');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const router = express.Router();

router.get('/user', async (req, res) => {
  try {
    const dbResponse = await User.find();
    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.post('/user/signup', async (req, res) => {
  try {
    const { email, password, confirmPassword } = req.body;
    const user = await User.findOne({ email: email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords doesn't match" });
    }
    const hashedPassword = await bcrypt.hash(password, 2);
    const newUser = await User.create({
      ...req.body,
      password: hashedPassword,
    });
    return res.status(201).json({ message: 'User added successfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.post('/user/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.status(400).json({ message: 'email or password incorrect' });
    }
    const isMatching = await bcrypt.compare(password, user.password);
    if (!isMatching) {
      return res.status(400).json({ message: 'email or passsword incorrect' });
    }
    const token = jwt.sign(
      { id: user._id, email: user.email, role: 'USER' },
      process.env.SECRET_KEY,
      { expiresIn: '1d' }
    );
    return res.status(200).json({ message: 'Logged In successfully', token });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;
