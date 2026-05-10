import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { CreditCard, Truck, ShieldCheck, CheckCircle, ArrowLeft, AlertCircle } from 'lucide-react';
import { clearCart } from '../store/cartSlice';
import { addOrder } from '../store/authSlice';
import Layout from '../components/Layout';
import './Checkout.css';

const checkoutSchema = z.object({
  email: z.string().min(1, 'Required').email('Invalid email'),
  firstName: z.string().min(1, 'Required').min(2, 'Too short'),
  lastName: z.string().min(1, 'Required').min(2, 'Too short'),
  address: z.string().min(1, 'Required').min(5, 'Too short'),
  city: z.string().min(1, 'Required').min(2, 'Too short'),
  zipCode: z.string().min(1, 'Required').min(5, 'Invalid zip'),
  cardNumber: z.string().min(1, 'Required').min(16, 'Incomplete card').max(16),
  expiry: z.string().min(1, 'Required').regex(/^(0[1-9]|1[0-2])\/([0-9]{2})$/, 'Use MM/YY'),
  cvv: z.string().min(1, 'Required').min(3, 'Too short').max(3),
});

const Checkout: React.FC = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { items, totalAmount } = useSelector((state: any) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(checkoutSchema)
  });

  React.useEffect(() => {
    if (items.length === 0 && !isSuccess) {
      navigate('/');
    }
  }, [items, isSuccess, navigate]);

  const onSubmit = async () => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    dispatch(addOrder({
      items: items.map((i: any) => ({ id: i.id, title: i.title, quantity: i.quantity, price: i.price, image: i.image })),
      totalAmount
    }));

    setIsProcessing(false);
    setIsSuccess(true);
    dispatch(clearCart());
  };

  if (isSuccess) {
    return (
      <Layout>
        <div className="successContainer">
          <div className="successCard">
            <div className="successIcon">
              <CheckCircle size={80} />
            </div>
            <h1>Order Placed!</h1>
            <p>Thank you for your purchase. Your order has been successfully placed and is now being processed.</p>
            
            <div className="successActionsStack">
              <button onClick={() => navigate('/orders')} className="primaryAction">
                Track My Order
              </button>
              <button onClick={() => navigate('/')} className="secondaryAction">
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="checkoutPage">
        <button onClick={() => navigate(-1)} className="backBtn" style={{ marginBottom: '1rem', border: 'none', background: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
          <ArrowLeft size={18} />
          <span>Back to Bag</span>
        </button>
        <h1>Checkout</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="formContainer">
          <div className="sections">
            <div className="section">
              <div className="sectionHeader">
                <Truck size={24} />
                <h3>Shipping Information</h3>
              </div>
              <div className="grid">
                <div className="inputGroupFull">
                  <label>Email Address</label>
                  <input 
                    {...register('email')} 
                    placeholder="email@example.com" 
                    className={errors.email ? 'errorInput' : ''}
                  />
                  {errors.email && (
                    <span className="errorMsg">
                      <AlertCircle size={14} />
                      {(errors.email as any).message}
                    </span>
                  )}
                </div>
                <div className="inputGroup">
                  <label>First Name</label>
                  <input 
                    {...register('firstName')} 
                    className={errors.firstName ? 'errorInput' : ''}
                  />
                  {errors.firstName && (
                    <span className="errorMsg">
                      <AlertCircle size={14} />
                      {(errors.firstName as any).message}
                    </span>
                  )}
                </div>
                <div className="inputGroup">
                  <label>Last Name</label>
                  <input 
                    {...register('lastName')} 
                    className={errors.lastName ? 'errorInput' : ''}
                  />
                  {errors.lastName && (
                    <span className="errorMsg">
                      <AlertCircle size={14} />
                      {(errors.lastName as any).message}
                    </span>
                  )}
                </div>
                <div className="inputGroupFull">
                  <label>Address</label>
                  <input 
                    {...register('address')} 
                    className={errors.address ? 'errorInput' : ''}
                  />
                  {errors.address && (
                    <span className="errorMsg">
                      <AlertCircle size={14} />
                      {(errors.address as any).message}
                    </span>
                  )}
                </div>
                <div className="inputGroup">
                  <label>City</label>
                  <input 
                    {...register('city')} 
                    className={errors.city ? 'errorInput' : ''}
                  />
                  {errors.city && (
                    <span className="errorMsg">
                      <AlertCircle size={14} />
                      {(errors.city as any).message}
                    </span>
                  )}
                </div>
                <div className="inputGroup">
                  <label>Zip Code</label>
                  <input 
                    {...register('zipCode')} 
                    className={errors.zipCode ? 'errorInput' : ''}
                  />
                  {errors.zipCode && (
                    <span className="errorMsg">
                      <AlertCircle size={14} />
                      {(errors.zipCode as any).message}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="section">
              <div className="sectionHeader">
                <CreditCard size={24} />
                <h3>Payment Details</h3>
              </div>
              <div className="grid">
                <div className="inputGroupFull">
                  <label>Card Number</label>
                  <input 
                    {...register('cardNumber')} 
                    placeholder="0000 0000 0000 0000" 
                    maxLength={16}
                    className={errors.cardNumber ? 'errorInput' : ''}
                    onInput={(e: any) => {
                      e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 16);
                    }}
                  />
                  {errors.cardNumber && (
                    <span className="errorMsg">
                      <AlertCircle size={14} />
                      {(errors.cardNumber as any).message}
                    </span>
                  )}
                </div>
                <div className="inputGroup">
                  <label>Expiry Date</label>
                  <input 
                    {...register('expiry')} 
                    placeholder="MM/YY" 
                    maxLength={5}
                    className={errors.expiry ? 'errorInput' : ''}
                    onInput={(e: any) => {
                      let val = e.target.value.replace(/[^0-9/]/g, '');
                      if (val.length === 2 && !val.includes('/')) {
                        val += '/';
                      }
                      e.target.value = val.slice(0, 5);
                    }}
                  />
                  {errors.expiry && (
                    <span className="errorMsg">
                      <AlertCircle size={14} />
                      {(errors.expiry as any).message}
                    </span>
                  )}
                </div>
                <div className="inputGroup">
                  <label>CVV</label>
                  <input 
                    {...register('cvv')} 
                    placeholder="123" 
                    maxLength={3}
                    className={errors.cvv ? 'errorInput' : ''}
                    onInput={(e: any) => {
                      e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 3);
                    }}
                  />
                  {errors.cvv && (
                    <span className="errorMsg">
                      <AlertCircle size={14} />
                      {(errors.cvv as any).message}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="orderSummary">
            <h3>Order Summary</h3>
            {items.map((item: any) => (
              <div key={item.id} className="summaryItem">
                <span>{item.title.substring(0, 20)}... x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="total">
              <span>Total</span>
              <span>${(totalAmount || 0).toFixed(2)}</span>
            </div>
            <button type="submit" disabled={isProcessing} className="submitBtn">
              {isProcessing ? 'Processing...' : `Pay $${(totalAmount || 0).toFixed(2)}`}
            </button>
            <div className="secureNote">
              <ShieldCheck size={16} />
              <span>Secure, encrypted payment</span>
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default Checkout;
