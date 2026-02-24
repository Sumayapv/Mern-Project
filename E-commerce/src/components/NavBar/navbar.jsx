import { Link } from 'react-router-dom';
import { UserRound } from 'lucide-react';
import { ShoppingCart } from 'lucide-react';
import { ShoppingBasket } from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './navbar.css';

const NavBar = ({ onSearch }) => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const searchProducts = e => {
    e.preventDefault();
    onSearch(searchInput);
  };
  const onLogOut = () => {
    localStorage.removeItem('TOKEN');
    setIsLoggedIn(false);
    navigate('/');
    toast.info('👋 You have been logged out!', {
      theme: 'dark',
    });
  };

  useEffect(() => {
    const token = localStorage.getItem('TOKEN');
    setIsLoggedIn(!!token);
  }, []);
  return (
    <>
      <div className="navigation-bar">
        <div className="logo">
          <Link className="navigation-link" to={'/'}>
            <p>EasyShop</p>
          </Link>
        </div>
        <form className="search-bar" onSubmit={searchProducts}>
          <input
            type="text"
            placeholder="Search product name"
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
        <div className="more-settings">
          <Link className="navigation-link" to={'/addproduct'}>
            <ShoppingBasket />
            <p>Sell</p>
          </Link>
          <Link className="navigation-link" to={'/cart'}>
            <ShoppingCart />
            <p>Cart</p>
          </Link>

          {isLoggedIn ? (
            <div className="user">
              <div className="user-account">
                <UserRound className="user-round" />
                <p>Your Account</p>
              </div>
              <Link className="navigation-link" to={'/myproducts'}>
                My Products
              </Link>
              <button onClick={onLogOut}>Logout</button>
            </div>
          ) : (
            <Link className="navigation-link" to={'/login'}>
              <UserRound className="user-round" />
              <p>Register/Login</p>
            </Link>
          )}
        </div>
      </div>
    </>
  );
};
export default NavBar;
