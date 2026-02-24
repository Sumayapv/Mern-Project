import { useState } from 'react';
import Button from '../../components/Button/button';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './signup.css';

const SignUp = () => {
  const navigate = useNavigate();
  const [userInput, setUserInput] = useState({
    name: '',
    email: '',
    password: '',
  });
  const onInput = (e, keyname) => {
    setUserInput({ ...userInput, [keyname]: e.target.value });
  };
  const onSignUp = async () => {
    const response = await axios.post(
      'http://localhost:8000/user/signup',
      userInput
    );
    navigate('/');
  };
  return (
    <>
      <div className="signup-page">
        <img src="Ellipse 2.png" className="ellipse2" />
        <img src="Animation 2.png" className="signup-image" />
        <div className="signup-container">
          <h2>Register Yourself</h2>
          <p>Begin your journey with us today</p>
          <div className="signup-input">
            <p>Name: </p>
            <input
              type="text"
              onChange={e => {
                onInput(e, 'name');
              }}
            />
            <p>Email: </p>
            <input
              type="text"
              onChange={e => {
                onInput(e, 'email');
              }}
            />
            <p>Password: </p>
            <input
              type="password"
              onChange={e => {
                onInput(e, 'password');
              }}
            />
            <p>Confirm Password: </p>
            <input
              type="text"
              onChange={e => {
                onInput(e, 'confirmPassword');
              }}
            />
          </div>
          <Button text="SignUp" onClick={onSignUp} />
          <div className="signup-login">
            <p>
              Already have an account?{' '}
              <Link to={'/login'} className="navigation-link">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
