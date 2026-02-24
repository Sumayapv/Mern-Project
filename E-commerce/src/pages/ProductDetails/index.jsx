import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Button } from 'antd';
import { toast } from 'react-toastify';
import NavBar from '../../components/NavBar/navbar';
import { useNavigate } from 'react-router-dom';
import './productDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [details, setDetails] = useState([]);
  const productDetails = async () => {
    const response = await axios.get(
      `http://localhost:8000/products/details/${id}`
    );
    setDetails(response.data);
  };
  const onAddtoCart = async () => {
    const token = localStorage.getItem('TOKEN');
    if (!token) {
      navigate('/login');
      toast.info('You need to log in to add items to your cart. ', {
        theme: 'dark',
      });
      return;
    }
    try {
      const response = await axios.post(
        'http://localhost:8000/cart',
        {
          productId: id,
          qty: 1,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success('Item Added to cart', { theme: 'dark' });
    } catch (e) {
      console.log('failed');
    }
  };
  useEffect(() => {
    productDetails();
  }, [id]);
  return (
    <>
      <NavBar />
      <div className="products">
        <div className="product-title">
          <h3>{details.title}</h3>
        </div>
        <div className="product-image">
          {details.image?.map(img => (
            <img src={img} />
          ))}
        </div>
        <h5 className="price">₹ {details.price}</h5>
        <p className="desc">{details.description}</p>
        <Button className="cart-btn" onClick={onAddtoCart}>
          Add to Cart
        </Button>
      </div>
    </>
  );
};
export default ProductDetails;
