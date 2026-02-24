import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import AddProduct from './pages/AddProducts';
import Products from './pages/Products';
import MyProducts from './pages/MyProducts';
import Cart from './pages/Cart';
import ProductDetails from './pages/ProductDetails';
import { ToastContainer, Bounce } from 'react-toastify';

import 'react-toastify/dist/ReactToastify.css';
import './app.css';

const App = () => {
  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />

      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/signup" element={<SignUp />}></Route>
        <Route path="/addproduct" element={<AddProduct />}></Route>
        <Route path="/editproduct/:id" element={<AddProduct />}></Route>
        <Route path="/products/:id" element={<Products />}></Route>
        <Route path="/cart" element={<Cart />}></Route>
        <Route path="/myproducts" element={<MyProducts />}></Route>
        <Route
          path="/products/details/:id"
          element={<ProductDetails />}
        ></Route>
      </Routes>
    </>
  );
};
export default App;
