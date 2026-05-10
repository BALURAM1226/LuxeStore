import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useGetProductsQuery } from '../api/productApi';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';
import ProductSkeleton from '../components/ProductSkeleton';
import './Home.css';

import BannerCarousel from '../components/BannerCarousel';

const Home: React.FC = () => {
  // Use any for simpler state access
  const { selectedCategory, sortBy } = useSelector((state: any) => state.products);
  
  const { data: products = [], isLoading, isError } = useGetProductsQuery();
  
  // Keep the advanced filtering/sorting logic but with simple types
  const filteredItems = useMemo(() => {
    let result = products.filter((item: any) => {
      return selectedCategory === 'all' || item.category === selectedCategory;
    });

    const sorted = [...result];
    if (sortBy === 'price-low') sorted.sort((a: any, b: any) => a.price - b.price);
    if (sortBy === 'price-high') sorted.sort((a: any, b: any) => b.price - a.price);
    if (sortBy === 'rating') sorted.sort((a: any, b: any) => b.rating.rate - a.rating.rate);

    return sorted;
  }, [products, selectedCategory, sortBy]);

  if (isError) {
    return (
      <Layout>
        <div className="errorMsg">
          <h2>Oops! Something went wrong.</h2>
          <p>Please try again later.</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="home">
        <BannerCarousel />

        <Filters />

        {isLoading ? (
          <div className="productsGrid">
            {Array(8).fill(0).map((_, i) => <ProductSkeleton key={i} />)}
          </div>
        ) : (
          <div className="productsGrid">
            {filteredItems.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Home;
