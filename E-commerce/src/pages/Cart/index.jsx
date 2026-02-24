import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import './cart.css';

const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState({ items: [] });
  const [payment, setPayment] = useState(false);
  const [method, setMethod] = useState('card');
  const cartCount = async () => {
    const token = localStorage.getItem('TOKEN');
    if (!token) {
      navigate('/login');
      toast.info('You need to log in to continue ', {
        theme: 'dark',
      });
      return;
    }
    const response = await axios.get('http://localhost:8000/cart', {
      headers: { Authorization: `Bearer ${token}` },
    });
    setCart(response.data);
    console.log(response.data);
  };
  const onPayment = () => {
    toast.success('Payment successfull ✅', { theme: 'dark' });
    setCart({ items: [] });
    setPayment(false);
  };
  let total = 0;
  console.log(cart);
  cart.items.forEach(item => {
    console.log(item);
    total += item?.product?.price || 0;
  });
  useEffect(() => {
    cartCount();
  }, []);

  return (
    <div className="cart">
      <h2 className="cart-title">Your Cart</h2>
      <div className="cart-container">
        {cart.items.length === 0 ? (
          <p className="empty-cart">Your cart is empty</p>
        ) : (
          <>
            {cart.items.map(i => (
              <div className="cart-card">
                <img src={i.product?.image[0]} />
                <div className="cart-details">
                  <h3>{i.product?.title}</h3>
                  <p className="cart-price">₹ {i.product?.price}</p>
                </div>
              </div>
            ))}
            <div className="cart-total">
              <h3>Total: ₹ {total}</h3>
            </div>
            {!payment ? (
              <button className="checkout-btn" onClick={() => setPayment(true)}>
                Checkout
              </button>
            ) : (
              <div className="payment-box">
                <h3>Choose Payment method</h3>
                <label>
                  <input
                    type="radio"
                    value="card"
                    checked={method === 'card'}
                    onChange={e => setMethod(e.target.value)}
                  />
                  Credit / Debit Card
                </label>
                <label>
                  <input
                    type="radio"
                    value="upi"
                    checked={method === 'upi'}
                    onChange={e => setMethod(e.target.value)}
                  />
                  UPI
                </label>
                <label>
                  <input
                    type="radio"
                    value="cod"
                    checked={method === 'cod'}
                    onChange={e => setMethod(e.target.value)}
                  />
                  Cash on Delivery
                </label>
                <button className="pay-btn" onClick={onPayment}>
                  Pay Now
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
