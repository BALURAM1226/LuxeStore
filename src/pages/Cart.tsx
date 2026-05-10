import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { removeFromCart, updateQuantity } from '../store/cartSlice';
import { useToast } from '../components/Toast';
import Layout from '../components/Layout';
import './Cart.css';

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { showToast } = useToast();
  
  // Use 'any' for simpler Redux access
  const { items, totalAmount } = useSelector((state: any) => state.cart);
  const isAuthenticated = useSelector((state: any) => state.auth?.isAuthenticated);

  const handleCheckout = () => {
    if (isAuthenticated) {
      navigate('/checkout');
    } else {
      showToast('Please sign in to continue to checkout', 'error');
      navigate('/login', { state: { from: location.pathname } });
    }
  };

  const handleUpdateQty = (id: number, quantity: number) => {
    if (quantity > 0) {
      dispatch(updateQuantity({ id, quantity }));
    }
  };

  const handleRemove = (id: number) => {
    dispatch(removeFromCart(id));
  };

  return (
    <Layout>
      <div className="cartPage">
        <div className="header">
          <button onClick={() => navigate(-1)} className="backBtn">
            <ArrowLeft size={18} />
            <span>Continue Shopping</span>
          </button>
          <h1>Your Bag</h1>
        </div>

        {items.length === 0 ? (
          <div className="emptyCart">
            <ShoppingBag size={80} className="emptyIcon" />
            <h2>Your bag is empty</h2>
            <p>Looks like you haven't added anything to your bag yet.</p>
            <Link to="/" className="shopBtn">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="content">
            <div className="itemsList">
              {items.map((item: any) => (
                <div key={item.id} className="item">
                  <div className="itemImage">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="itemInfo">
                    <Link to={`/product/${item.id}`} className="itemTitle">
                      {item.title}
                    </Link>
                    <p className="itemCategory">{item.category}</p>
                    <div className="itemControls">
                      <div className="quantity">
                        <button 
                          onClick={() => handleUpdateQty(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => handleUpdateQty(item.id, item.quantity + 1)}>
                          <Plus size={14} />
                        </button>
                      </div>
                      <button onClick={() => handleRemove(item.id)} className="removeBtn">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="itemPrice">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="summary">
              <h3>Order Summary</h3>
              <div className="summaryRow">
                <span>Subtotal</span>
                <span>${(totalAmount || 0).toFixed(2)}</span>
              </div>
              <div className="summaryRow">
                <span>Shipping</span>
                <span className="free">Free</span>
              </div>
              <div className="summaryRow">
                <span>Tax</span>
                <span>$0.00</span>
              </div>
              <div className="totalRow">
                <span>Total</span>
                <span>${(totalAmount || 0).toFixed(2)}</span>
              </div>
              <button 
                className="checkoutBtn"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Cart;
