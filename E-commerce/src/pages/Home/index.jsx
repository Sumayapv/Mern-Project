import { useEffect, useState } from 'react';
import NavBar from '../../components/NavBar/navbar';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import './home.css';

const Home = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState([]);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const fetchProduct = async (query = '') => {
    const response = await axios.get('http://localhost:8000/product', {
      params: { search: query },
    });
    setProducts(response.data);
  };
  const fetchCategory = async () => {
    const response = await axios.get('http://localhost:8000/category');
    setCategory(response.data);
  };

  useEffect(() => {
    fetchProduct(search), fetchCategory();
  }, [search]);
  return (
    <>
      <NavBar onSearch={setSearch} />
      <div className="display">
        <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
          <SwiperSlide>
            <img src="sample2.jpg" alt="Banner 1" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="sample.jpg" alt="Banner 2" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="sample4.jpg" alt="Banner 2" />
          </SwiperSlide>
        </Swiper>
        <div className="category-title">
          <p>Category</p>
        </div>
        <div className="category">
          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={1}
            slidesPerView={7}
          >
            {category.map(item => {
              return (
                <SwiperSlide>
                  <div
                    className="each-category"
                    onClick={() => navigate(`/products/${item._id}`)}
                  >
                    <img src={item.image} />
                    <p>{item.name}</p>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
        <div className="products-container">
          {products.map(item => {
            return (
              <div
                className="products-card"
                onClick={() => navigate(`/products/details/${item._id}`)}
              >
                <img src={item.image[0]} />
                <h3>{item.title}</h3>
                <h5 className="price">₹ {item.price}</h5>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Home;
