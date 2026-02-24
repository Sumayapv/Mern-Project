import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/Button/button';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useState } from 'react';
import './login.css';

const Login = () => {
  const navigate = useNavigate();
  const [userInput, setUserInput] = useState({ email: '', password: '' });
  const onInput = (e, keyname) => {
    setUserInput({ ...userInput, [keyname]: e.target.value });
  };
  const onLogin = async () => {
    try {
      const response = await axios.post(
        'http://localhost:8000/user/login',
        userInput
      );
      localStorage.setItem('TOKEN', response.data.token);
      toast.success('Login successful! Welcome back 🎉', { theme: 'dark' });
      navigate('/');
    } catch (e) {
      toast.error('Email or password incorrect ', {
        theme: 'dark',
      });
    }
  };
  return (
    <>
      <div className="login-page">
        <img src="Ellipse 1.png" className="ellipse" />
        <img src="Animation.png" className="login-image" />
        <div className="login-container">
          <h2>Welcome Back</h2>
          <p>Login to continue shopping</p>
          <div className="login-input">
            <p>Email</p>
            <input
              type="text"
              onChange={e => {
                onInput(e, 'email');
              }}
            />
            <p>Password</p>
            <input
              type="password"
              onChange={e => {
                onInput(e, 'password');
              }}
            />
            <Button text="Login" onClick={onLogin} />
          </div>
          <div className="login-register">
            <p>Don't have an account?</p>
            <Link className="navigation-link" to={'/signup'}>
              Register Here
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
