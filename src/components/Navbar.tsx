import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, User, X, Heart, LogOut, Package, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { RootState } from '../store';
import { useGetProductsQuery } from '../api/productApi';
import { useDebounce } from '../hooks/useDebounce';
import './Navbar.css';

const Navbar: React.FC = () => {
  const [localSearch, setLocalSearch] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const debouncedSearch = useDebounce(localSearch, 300);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  
  const totalQuantity = useSelector((state: RootState) => state.cart.totalQuantity);
  const wishlistItems = useSelector((state: any) => state.wishlist.items);
  const { isAuthenticated, user } = useSelector((state: any) => state.auth);
  const dispatch = useDispatch();
  const { data: products = [] } = useGetProductsQuery();

  const handleLogout = () => {
    dispatch({ type: 'auth/logout' });
    navigate('/');
  };

  // Filter products for the dropdown based on debounced search
  const searchResults = useMemo(() => {
    if (!debouncedSearch.trim()) return [];
    return products.filter(p => 
      p.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(debouncedSearch.toLowerCase())
    ).slice(0, 5); // Limit to 5 results for clean UI
  }, [debouncedSearch, products]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleResultClick = (id: number) => {
    setLocalSearch('');
    setShowDropdown(false);
    navigate(`/product/${id}`);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="logoSection" onClick={() => setLocalSearch('')}>
          <h1 className="logo">LUXE<span>STORE</span></h1>
        </Link>

        <div className="searchSection" ref={dropdownRef}>
          <div className="searchBar">
            <Search size={20} className="searchIcon" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => setShowDropdown(true)}
            />
            {localSearch && (
              <button className="clearBtn" onClick={() => setLocalSearch('')}>
                <X size={16} />
              </button>
            )}
          </div>

          <AnimatePresence>
            {showDropdown && localSearch.trim().length > 0 && (
              <motion.div 
                className="dropdown"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                {searchResults.length > 0 ? (
                  <div className="results">
                    {searchResults.map((product: any) => (
                      <div 
                        key={product.id} 
                        className="resultItem"
                        onClick={() => handleResultClick(product.id)}
                      >
                        <img src={product.image} alt={product.title} />
                        <div className="resultInfo">
                          <p className="resultTitle">{product.title}</p>
                          <p className="resultPrice">${product.price.toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                    <Link 
                      to="/" 
                      className="viewAll"
                      onClick={() => setShowDropdown(false)}
                    >
                      View all results
                    </Link>
                  </div>
                ) : (
                  <div className="noResults">
                    No products found for "{localSearch}"
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="actions">
          {isAuthenticated ? (
            <div className="userDropdownContainer" ref={userMenuRef}>
              <button 
                className="userMenuBtn" 
                onClick={() => setShowUserMenu(!showUserMenu)}
              >
                <div className="userIcon">
                  <User size={20} />
                </div>
                <span className="userNameShort">
                  {user?.name?.split(' ')[0] || user?.email?.split('@')[0]}
                </span>
                <ChevronDown size={14} className={`chevron ${showUserMenu ? 'open' : ''}`} />
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div 
                    className="userDropdown"
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  >
                    <div className="userHeader">
                      <p className="fullName">{user?.name || 'User'}</p>
                      <p className="email">{user?.email}</p>
                    </div>
                    <div className="dropdownDivider"></div>
                    <Link to="/orders" className="dropdownItem" onClick={() => setShowUserMenu(false)}>
                      <Package size={18} />
                      My Orders
                    </Link>
                    <Link to="/wishlist" className="dropdownItem" onClick={() => setShowUserMenu(false)}>
                      <div className="dropdownItemIcon">
                        <Heart size={18} />
                        {wishlistItems.length > 0 && <span className="dropdownBadge">{wishlistItems.length}</span>}
                      </div>
                      Wishlist
                    </Link>
                    <div className="dropdownDivider"></div>
                    <button className="dropdownItem logout" onClick={() => { handleLogout(); setShowUserMenu(false); }}>
                      <LogOut size={18} />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link to="/login" className="iconButton" title="Login">
              <User size={24} />
            </Link>
          )}
          <Link to="/cart" className="cartButton">
            <ShoppingCart size={24} />
            {totalQuantity > 0 && <span className="badge">{totalQuantity}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
