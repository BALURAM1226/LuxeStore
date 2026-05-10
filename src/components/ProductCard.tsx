import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShoppingBag, Eye, Plus, Minus, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { addToCart, updateQuantity } from '../store/cartSlice';
import { toggleWishlist } from '../store/wishlistSlice';
import { useToast } from './Toast';
import './ProductCard.css';

const ProductCard: React.FC<any> = ({ product }) => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  
  // Use any to keep code simpler
  const cartItem = useSelector((state: any) => 
    state.cart.items.find((item: any) => item.id === product.id)
  );
  const quantity = cartItem?.quantity || 0;

  const isWishlisted = useSelector((state: any) => 
    state.wishlist.items.some((item: any) => item.id === product.id)
  );

  const handleToggleWishlist = (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product));
    if (isWishlisted) {
      showToast('Removed from wishlist', 'info');
    } else {
      showToast('Added to wishlist', 'success');
    }
  };

  const handleAddToCart = (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart(product));
    showToast(`Added ${product.title.substring(0, 20)} to bag`, 'success');
  };

  const handleUpdateQuantity = (e: any, newQty: number) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(updateQuantity({ id: product.id, quantity: newQty }));
  };

  return (
    <motion.div 
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
    >
      <Link to={`/product/${product.id}`} className="imageLink">
        <div className="imageContainer">
          <button 
            className="wishlistBtn" 
            onClick={handleToggleWishlist}
            style={{ position: 'absolute', top: 10, right: 10, zIndex: 10, background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <Heart size={22} fill={isWishlisted ? "#ef4444" : "none"} color={isWishlisted ? "#ef4444" : "#94a3b8"} />
          </button>
          <img src={product.image} alt={product.title} loading="lazy" />
          <div className="overlay">
            <div className="quickView">
              <Eye size={20} />
              <span>View Details</span>
            </div>
          </div>
        </div>
      </Link>

      <div className="content">
        <span className="category">{product.category}</span>
        <h3 className="title">{product.title}</h3>
        
        <div className="rating">
          <Star size={14} fill="#f59e0b" color="#f59e0b" />
          <span>{product.rating.rate} ({product.rating.count})</span>
        </div>

        <div className="footer">
          <span className="price">${product.price.toFixed(2)}</span>
          
          <div className="actionArea">
            <AnimatePresence mode="wait">
              {quantity === 0 ? (
                <motion.button 
                  key="add"
                  className="addBtn" 
                  onClick={handleAddToCart}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ShoppingBag size={18} />
                  <span>Add</span>
                </motion.button>
              ) : (
                <motion.div 
                  key="quantity"
                  className="quantitySelector"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <button onClick={(e) => handleUpdateQuantity(e, quantity - 1)} className="qtyBtn">
                    <Minus size={14} />
                  </button>
                  <span className="qtyText">{quantity}</span>
                  <button onClick={(e) => handleUpdateQuantity(e, quantity + 1)} className="qtyBtn">
                    <Plus size={14} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
