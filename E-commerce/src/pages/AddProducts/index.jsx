import { useEffect, useState } from 'react';
import MyButton from '../../components/Button/button';
import { useNavigate, useParams } from 'react-router-dom';
import { UploadOutlined } from '@ant-design/icons';
import { Button, Upload } from 'antd';
import axios from 'axios';

import './addproduct.css';

const AddProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [category, setCategory] = useState([]);
  const [products, setProducts] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    brand: '',
    image: [],
  });
  const [image, setImage] = useState({});
  const onaddProducts = (e, keyname) => {
    setProducts({ ...products, [keyname]: e.target.value });
    console.log({ ...products, [keyname]: e.target.value });
  };
  const onClick = async () => {
    try {
      const token = localStorage.getItem('TOKEN');
      if (id) {
        const response = await axios.patch(
          `http://localhost:8000/product/${id}`,
          products,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        navigate('/myproducts');
      } else {
        const formdata = new FormData();
        image.forEach(file => {
          formdata.append('avatar', file);
        });
        const imgResponse = await axios.post(
          'http://localhost:8000/image',
          formdata
        );

        const imageUrls = imgResponse.data.urls;
        const response = await axios.post(
          'http://localhost:8000/product',
          {
            ...products,
            image: imageUrls,
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        navigate('/');
      }
    } catch (e) {
      console.log(e);
    }
  };
  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8000/products/details/${id}`
      );
      setProducts(response.data);
    } catch (e) {
      console.log(e);
    }
  };
  const fetchCategory = async () => {
    const response = await axios.get('http://localhost:8000/category');
    setCategory(response.data);
  };

  useEffect(() => {
    fetchCategory();
    if (id) {
      fetchProducts();
    }
  }, [id]);

  return (
    <>
      <div className="add-product">
        <div className="container">
          <div className="title">
            <h1>{id ? 'Edit-Products' : 'Add-Products'}</h1>
          </div>
          <div className="add-product-input">
            <p>Title: </p>
            <input
              type="text"
              value={products.title}
              onChange={e => {
                onaddProducts(e, 'title');
              }}
            />
            <p>Description: </p>
            <input
              type="text"
              value={products.description}
              onChange={e => {
                onaddProducts(e, 'description');
              }}
            />
            <p>Price: </p>
            <input
              type="Number"
              value={products.price}
              onChange={e => {
                onaddProducts(e, 'price');
              }}
            />
            <p>Category: </p>
            <select
              name="category"
              value={products.category}
              onChange={e => {
                onaddProducts(e, 'category');
              }}
            >
              <option value="">select a category</option>
              {category.map(item => (
                <option value={item._id}>{item.name}</option>
              ))}
            </select>
            <p>Brand: </p>
            <input
              type="text"
              value={products.brand}
              onChange={e => {
                onaddProducts(e, 'brand');
              }}
            />

            <p>Stock: </p>
            <input
              type="text"
              value={products.stock}
              onChange={e => {
                onaddProducts(e, 'stock');
              }}
            />
            <p>Add Images</p>
            <Upload
              action="http://localhost:8000/image"
              listType="picture"
              multiple={true}
              beforeUpload={() => false}
              onChange={e => {
                setImage(e.fileList.map(file => file.originFileObj));
              }}
            >
              <Button type="primary" icon={<UploadOutlined />}>
                Upload
              </Button>
            </Upload>
          </div>
          <MyButton
            text={id ? 'EDIT PRODUCT' : 'ADD PRODUCT'}
            onClick={onClick}
          />
        </div>
      </div>
    </>
  );
};

export default AddProduct;
