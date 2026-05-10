import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedCategory, setSortBy } from '../store/productSlice';
import { useGetCategoriesQuery } from '../api/productApi';
import { ChevronDown } from 'lucide-react';
import './Filters.css';

const Filters: React.FC = () => {
  const dispatch = useDispatch();
  
  // Use any to make it simpler and less strict
  const { selectedCategory, sortBy } = useSelector((state: any) => state.products);
  const { data: categories = [] } = useGetCategoriesQuery();

  return (
    <div className="filters">
      <div className="categoryScroll">
        <button
          className={"categoryBtn " + (selectedCategory === 'all' ? 'active' : '')}
          onClick={() => dispatch(setSelectedCategory('all'))}
        >
          All Products
        </button>
        {categories.map((category: any) => (
          <button
            key={category}
            className={"categoryBtn " + (selectedCategory === category ? 'active' : '')}
            onClick={() => dispatch(setSelectedCategory(category))}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="sortWrapper">
        <span className="sortLabel">Sort by:</span>
        <div className="selectContainer">
          <select 
            value={sortBy} 
            onChange={(e) => dispatch(setSortBy(e.target.value as any))}
            className="sortSelect"
          >
            <option value="default">Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
          <ChevronDown className="selectIcon" size={16} />
        </div>
      </div>
    </div>
  );
};

export default Filters;
