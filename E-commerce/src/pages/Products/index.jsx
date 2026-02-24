import { useParams } from 'react-router-dom';
import axios from 'axios';
import { DownloadOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { Slider } from 'antd';
import { Checkbox, Divider } from 'antd';
import NavBar from '../../components/NavBar/navbar';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './products.css';

const Products = () => {
  const [value, setValue] = useState([0, 100000]);
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState([]);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    brands: [],
  });
  const [brand, setBrand] = useState([]);
  const CheckboxGroup = Checkbox.Group;
  const [checkedList, setCheckedList] = useState([]);
  const checkAll = brand.length === checkedList.length;
  const indeterminate =
    checkedList.length > 0 && checkedList.length < brand.length;
  const onChange = list => {
    setCheckedList(list);
  };

  const onCheckAllChange = e => {
    setCheckedList(e.target.checked ? brand : []);
  };
  const onProductClick = async (filters = {}, query = '') => {
    const response = await axios.get(
      `http://localhost:8000/products/category/${id}`,
      { params: { ...filters, search: query } }
    );
    setProduct(response.data);
    setBrand([...new Set(response.data.map(item => item.brand))]);
  };
  const onFilterApply = async () => {
    let filters = {};
    if (value[0] !== 0 || value[1] !== 100000) {
      (filters.minPrice = value[0]), (filters.maxPrice = value[1]);
    }
    if (checkedList.length > 0) {
      filters.brand = checkedList;
    }
    onProductClick(filters);
  };
  const clearFilters = () => {
    setFilters({ minPrice: '', maxPrice: '', brand: [] });
    onProductClick();
  };
  useEffect(() => {
    onProductClick({}, search);
  }, [id, search]);
  return (
    <>
      <NavBar onSearch={setSearch} />
      <div className="products-page">
        <div className="filters">
          <p>Price</p>
          <div className="price-slider">
            <Slider
              range={{ editable: true }}
              min={0}
              max={100000}
              value={value}
              onChange={setValue}
              className="price-slider"
            />
            <p>
              ₹ {value[0]} - ₹ {value[1]}
            </p>
          </div>
          <div className="brands">
            <p>Brands</p>
            <Checkbox
              indeterminate={indeterminate}
              onChange={onCheckAllChange}
              checked={checkAll}
            >
              <p> Check all</p>
            </Checkbox>
            <CheckboxGroup
              options={brand}
              value={checkedList}
              onChange={onChange}
            />
          </div>
          <Button type="primary" onClick={onFilterApply}>
            Apply filters
          </Button>
          <Button type="primary" onClick={clearFilters}>
            Clear filters
          </Button>
        </div>
        <div className="container">
          {product.map(item => {
            return (
              <div
                className="card"
                onClick={() => navigate(`/products/details/${item._id}`)}
              >
                <h3>{item.title}</h3>
                <img src={item.image[0]} />
                <h5 className="price">₹ {item.price}</h5>
                <p className="desc">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};
export default Products;
