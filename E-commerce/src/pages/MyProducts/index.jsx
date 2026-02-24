import axios from 'axios';
import { useEffect, useState } from 'react';
import NavBar from '../../components/NavBar/navbar';
import { useNavigate } from 'react-router-dom';
import './myproducts.css';

const MyProducts = () => {
  const [myProduct, setMyProduct] = useState([]);
  const navigate = useNavigate();
  const fetchMyProducts = async () => {
    try {
      const token = localStorage.getItem('TOKEN');
      const response = await axios.get('http://localhost:8000/my-products', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMyProduct(response.data);
    } catch (e) {
      console.log(e.message);
    }
  };
  const onDelete = async id => {
    try {
      const token = localStorage.getItem('TOKEN');
      await axios.delete(`http://localhost:8000/product/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMyProduct(myProduct.filter(p => p._id !== id));
    } catch (e) {
      console.log(e.message);
    }
  };

  const onEdit = id => {
    navigate(`/editproduct/${id}`);
  };

  useEffect(() => {
    fetchMyProducts();
  }, []);
  return (
    <>
      <NavBar />
      <div className="myproducts-title">
        <h2>My Products</h2>
      </div>
      <div className="myproducts-container">
        {myProduct.length == 0 ? (
          <p>No products added yet</p>
        ) : (
          myProduct.map(item => (
            <div className="myproducts-card">
              <img
                src={item.image[0]}
                onClick={() => navigate(`/products/details/${item._id}`)}
              />
              <h3 onClick={() => navigate(`/products/details/${item._id}`)}>
                {item.title}
              </h3>
              <h5>₹ {item.price}</h5>
              <button onClick={() => onEdit(item._id)}>Edit</button>
              <button onClick={() => onDelete(item._id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </>
  );
};
export default MyProducts;
