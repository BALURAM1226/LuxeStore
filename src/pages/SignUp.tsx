import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Layout from '../components/Layout';
import { useToast } from '../components/Toast';
import { register, login } from '../store/authSlice';
import './Auth.css';

const SignUp: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const handleSignUp = (e: any) => {
    e.preventDefault();
    if (name && email && password) {
      // 1. Store in simulated DB
      dispatch(register({ name, email, password }));
      // 2. Log them in
      dispatch(login({ name, email }));
      
      showToast('Account created successfully!', 'success');
      const from = (location.state as any)?.from || '/';
      navigate(from);
    } else {
      showToast('Please fill in all fields', 'error');
    }
  };

  return (
    <Layout>
      <div className="authPage">
        <h2>Create Account</h2>
        <form className="authForm" onSubmit={handleSignUp}>
          <div className="authGroup">
            <label>Full Name</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="John Doe" 
            />
          </div>
          <div className="authGroup">
            <label>Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="Enter your email" 
            />
          </div>
          <div className="authGroup">
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="Create a password" 
            />
          </div>
          <button type="submit" className="authBtn">Sign Up</button>
        </form>
        <p className="authLink">
          Already have an account? <Link to="/login" state={{ from: (location.state as any)?.from }}>Sign in here</Link>
        </p>
      </div>
    </Layout>
  );
};

export default SignUp;
