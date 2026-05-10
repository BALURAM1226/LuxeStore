import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Layout from '../components/Layout';
import { useToast } from '../components/Toast';
import { login } from '../store/authSlice';
import './Auth.css';

const SignIn: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { registeredUsers } = useSelector((state: any) => state.auth);
  const { showToast } = useToast();

  const handleSignIn = (e: any) => {
    e.preventDefault();
    if (email && password) {
      // Find user in simulated DB
      const user = registeredUsers.find((u: any) => u.email === email && u.password === password);
      
      if (user) {
        dispatch(login({ name: user.name, email: user.email }));
        showToast('Successfully signed in!', 'success');
        const from = (location.state as any)?.from || '/';
        navigate(from);
      } else {
        showToast('Invalid email or password', 'error');
      }
    } else {
      showToast('Please fill in all fields', 'error');
    }
  };

  return (
    <Layout>
      <div className="authPage">
        <h2>Welcome Back</h2>
        <form className="authForm" onSubmit={handleSignIn}>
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
              placeholder="Enter your password" 
            />
          </div>
          <button type="submit" className="authBtn">Sign In</button>
        </form>
        <p className="authLink">
          Don't have an account? <Link to="/signup" state={{ from: (location.state as any)?.from }}>Sign up here</Link>
        </p>
      </div>
    </Layout>
  );
};

export default SignIn;
