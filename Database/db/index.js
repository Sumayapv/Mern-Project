const mongoose = require('mongoose');

mongoose
  .connect('mongodb://localhost:27017/e-commerce')
  .then(() => {
    console.log('Connected to Database');
  })
  .catch(e => {
    console.log(e.message);
  });

module.exports = mongoose;
