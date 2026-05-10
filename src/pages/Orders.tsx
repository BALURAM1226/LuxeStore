import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Package, Calendar, ArrowRight, X, ExternalLink, Truck as TruckIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from '../components/Layout';
import './Orders.css';

const Orders: React.FC = () => {
  const { user } = useSelector((state: any) => state.auth);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [, setTick] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => setTick(t => t + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const orders = user?.orders || [];

  const getOrderStatus = (order: any) => {
    if (!order.createdAt) return order.status || 'Confirmed';
    const elapsed = (Date.now() - order.createdAt) / 1000 / 60; // in minutes
    if (elapsed > 2) return 'Delivered';
    if (elapsed > 1) return 'Shipped';
    return 'Confirmed';
  };

  const getProgressPercentage = (order: any) => {
    if (!order.createdAt) return 0;
    const elapsedSeconds = (Date.now() - order.createdAt) / 1000;
    const totalSeconds = 120; // 2 minutes
    const percentage = Math.min((elapsedSeconds / totalSeconds) * 100, 100);
    return percentage;
  };

  return (
    <Layout>
      <div className="ordersPage">
        <div className="header">
          <h1>
            My Orders
            {orders.length > 0 && <span className="orderCount">{orders.length}</span>}
          </h1>
          <p>View and track your recent purchases.</p>
        </div>

        {orders.length === 0 ? (
          <div className="emptyStateContainer">
            <div className="emptyIconContainer">
              <Package size={60} />
            </div>
            <h2>Your Order History is Empty</h2>
            <p>It looks like you haven't placed any orders yet. Explore our latest collections and find something you love!</p>
            <Link to="/" className="exploreBtn">
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="ordersList">
            {orders.map((order: any) => {
              const status = getOrderStatus(order);
              const progress = getProgressPercentage(order);
              return (
                <div key={order.id} className="orderCard">
                  <div className="orderHeader">
                    <div className="orderMeta">
                      <span className="orderId">{order.id}</span>
                      <span className="orderDate">
                        <Calendar size={14} />
                        {order.date}
                      </span>
                    </div>
                    <div className="orderTotal">
                      Total: <span>${order.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className={`orderProgress ${status === 'Delivered' ? 'isDelivered' : ''}`}>
                    <div className="progressTrack">
                      <div className="lineFill" style={{ width: `${progress}%` }}></div>
                    </div>

                    {status !== 'Delivered' && (
                      <div 
                        className="truckWrapper" 
                        style={{ 
                          left: `${progress}%`,
                          transform: 'translateX(-50%)' 
                        }}
                      >
                        <TruckIcon size={20} />
                      </div>
                    )}

                    <div className="progressSteps">
                      <div className={`progressStep ${progress >= 0 ? 'active' : ''}`}>
                        <div className="stepDot"></div>
                        <span>Confirmed</span>
                      </div>
                      <div className={`progressStep ${progress >= 50 ? 'active' : ''}`}>
                        <div className="stepDot"></div>
                        <span>Shipped</span>
                      </div>
                      <div className={`progressStep ${progress >= 100 ? 'active' : ''}`}>
                        <div className="stepDot"></div>
                        <span>Delivered</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="orderItems">
                    {order.items.slice(0, 3).map((item: any) => (
                      <div 
                        key={item.id} 
                        className="orderItem"
                        onClick={() => navigate(`/product/${item.id}`)}
                        title="View Product"
                      >
                        <img src={item.image} alt={item.title} />
                        <div className="itemInfo">
                          <p className="itemTitle">{item.title}</p>
                          <p className="itemQty">Qty: {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <div className="moreItems" onClick={() => setSelectedOrder(order)}>
                        +{order.items.length - 3} more items
                      </div>
                    )}
                  </div>

                  <div className="orderActions">
                    <button 
                      className="detailsBtn"
                      onClick={() => setSelectedOrder(order)}
                    >
                      Order Details <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <AnimatePresence>
          {selectedOrder && (() => {
            const status = getOrderStatus(selectedOrder);
            return (
              <div className="modalOverlay" onClick={() => setSelectedOrder(null)}>
                <motion.div 
                  className="modalContent"
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="modalHeader">
                    <h2>Order Details</h2>
                    <button className="closeBtn" onClick={() => setSelectedOrder(null)}>
                      <X size={24} />
                    </button>
                  </div>
                  
                  <div className="modalBody">
                    <div className="orderSummaryInfo">
                      <div className="infoItem">
                        <label>Order ID</label>
                        <p>{selectedOrder.id}</p>
                      </div>
                      <div className="infoItem">
                        <label>Order Date</label>
                        <p>{selectedOrder.date}</p>
                      </div>
                      <div className="infoItem">
                        <label>Total Amount</label>
                        <p className="modalPrice">${selectedOrder.totalAmount.toFixed(2)}</p>
                      </div>
                      <div className="infoItem">
                        <label>Status</label>
                        <p className={`statusText ${status.toLowerCase()}`}>{status}</p>
                      </div>
                    </div>

                    <div className="modalItemsList">
                      <h3>Items ({selectedOrder.items.length})</h3>
                      {selectedOrder.items.map((item: any) => (
                        <div key={item.id} className="modalItem">
                          <img src={item.image} alt={item.title} />
                          <div className="modalItemInfo">
                            <p className="modalItemTitle">{item.title}</p>
                            <p className="modalItemMeta">${item.price.toFixed(2)} x {item.quantity}</p>
                          </div>
                          <button 
                            className="viewItemBtn"
                            onClick={() => {
                              setSelectedOrder(null);
                              navigate(`/product/${item.id}`);
                            }}
                          >
                            <ExternalLink size={18} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="modalFooter">
                    <button className="closeModalBtn" onClick={() => setSelectedOrder(null)}>
                      Close
                    </button>
                  </div>
                </motion.div>
              </div>
            );
          })()}
        </AnimatePresence>
      </div>
    </Layout>
  );
};

export default Orders;
