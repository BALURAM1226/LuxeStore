import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import './Wishlist.css';

const Wishlist: React.FC = () => {
  const { items } = useSelector((state: any) => state.wishlist);

  return (
    <Layout>
      <div className="wishlistPage">
        <h1 className="pageTitle">Your Wishlist</h1>
        
        {items.length === 0 ? (
          <div className="emptyStateContainer">
            <div className="emptyIconContainer">
              <Heart size={60} />
            </div>
            <h2>Your Wishlist is Empty</h2>
            <p>Save items you love to your wishlist to easily find them later and keep track of your favorites!</p>
            <Link to="/" className="exploreBtn">
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="productGrid">
            {items.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Wishlist;
