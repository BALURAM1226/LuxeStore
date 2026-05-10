import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingCart, ArrowLeft, Star, ShieldCheck, Truck, RefreshCcw, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGetProductByIdQuery } from '../api/productApi';
import { addToCart, updateQuantity } from '../store/cartSlice';
import { useToast } from '../components/Toast';
import Layout from '../components/Layout';
import './ProductDetail.css';

const ProductDetail: React.FC = () => {
  const { id } = useParams<any>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { showToast } = useToast();

  // Use RTK Query hook
  const { data: product, isLoading, isError } = useGetProductByIdQuery(Number(id));

  // Simpler state access
  const cartItem = useSelector((state: any) => 
    state.cart.items.find((item: any) => item.id === Number(id))
  );
  const quantity = cartItem?.quantity || 0;

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart(product));
      showToast(`Added ${product.title.substring(0, 20)} to bag`, 'success');
    }
  };

  const handleUpdateQuantity = (newQty: number) => {
    if (product) {
      dispatch(updateQuantity({ id: product.id, quantity: newQty }));
    }
  };

  if (isLoading) return <Layout><div className="loading">Loading product details...</div></Layout>;
  if (isError || !product) return <Layout><div className="error">Product not found</div></Layout>;

  return (
    <Layout>
      <div className="productDetailPage">
        <div className="detailContainer">
        <button onClick={() => navigate(-1)} className="backBtn">
          <ArrowLeft size={20} />
          <span>Back to results</span>
        </button>

        <div className="detailGrid">
          <motion.div 
            className="imageSection"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="imageWrapper">
              <img src={product.image} alt={product.title} />
            </div>
          </motion.div>

          <motion.div 
            className="infoSection"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="category">{product.category}</span>
            <h1 className="title">{product.title}</h1>
            
            <div className="rating">
              <div className="stars">
                {Array(5).fill(0).map((_, i) => (
                  <Star key={i} size={18} fill={i < Math.round(product.rating.rate) ? "#f59e0b" : "none"} color="#f59e0b" />
                ))}
              </div>
              <span className="count">{product.rating.rate} ({product.rating.count} reviews)</span>
            </div>

            <p className="price">${product.price.toFixed(2)}</p>
            
            <p className="description">{product.description}</p>

            <div className="actions">
              <AnimatePresence mode="wait">
                {quantity === 0 ? (
                  <motion.button 
                    key="add"
                    className="addBtn" 
                    onClick={handleAddToCart}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <ShoppingCart size={20} />
                    <span>Add to Bag</span>
                  </motion.button>
                ) : (
                  <motion.div 
                    key="quantity"
                    className="quantitySelector"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <button onClick={() => handleUpdateQuantity(quantity - 1)} className="qtyBtn">
                      <Minus size={20} />
                    </button>
                    <span className="qtyText">{quantity} in Bag</span>
                    <button onClick={() => handleUpdateQuantity(quantity + 1)} className="qtyBtn">
                      <Plus size={20} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="features">
              <div className="feature">
                <Truck size={20} />
                <div>
                  <p className="fTitle">Free Shipping</p>
                  <p className="fDesc">On orders over $50</p>
                </div>
              </div>
              <div className="feature">
                <ShieldCheck size={20} />
                <div>
                  <p className="fTitle">Secure Payment</p>
                  <p className="fDesc">100% secure payment</p>
                </div>
              </div>
              <div className="feature">
                <RefreshCcw size={20} />
                <div>
                  <p className="fTitle">Easy Returns</p>
                  <p className="fDesc">30-day return policy</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetail;
