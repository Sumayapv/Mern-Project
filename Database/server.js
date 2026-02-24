const express = require('express');
const db = require('./db');
const dotenv = require('dotenv');
const UserRouter = require('./routes/user-routes');
const CategoryRouter = require('./routes/category-routes');
const ImageRouter = require('./routes/image-routes');
const ProductRouter = require('./routes/product-routes');
const CartRouter = require('./routes/cart-routes');
const cors = require('cors');

const app = express();
app.use(cors());
app.use('/image', express.static('public/image'));
app.use(express.json());

dotenv.config({ path: './.env' });

app.use(UserRouter);
app.use(ImageRouter);
app.use(CategoryRouter);
app.use(ProductRouter);
app.use(CartRouter);

app.listen(8000, () => {
  console.log('Running successfully');
});
