import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './BannerCarousel.css';

const banners = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&q=80',
    title: 'Modern Electronics',
    subtitle: 'Upgrade your life with our premium gadgets and devices.',
    buttonText: 'Shop Electronics'
  },
  {
    id: 2,
    image: 'https://images.pexels.com/photos/248077/pexels-photo-248077.jpeg?auto=compress&cs=tinysrgb&w=1200',
    title: 'Luxury Jewelery',
    subtitle: 'Discover timeless pieces for any special occasion.',
    buttonText: 'View Jewelery'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=1200&q=80',
    title: "Men's Clothing",
    subtitle: 'Elevate your everyday style with our latest menswear.',
    buttonText: 'Shop Men\'s'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80',
    title: "Women's Clothing",
    subtitle: 'Refresh your wardrobe with chic, modern pieces.',
    buttonText: 'Shop Women\'s'
  }
];

const BannerCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToNext = () => setCurrentIndex((prev) => (prev + 1) % banners.length);
  const goToPrev = () => setCurrentIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));

  return (
    <div className="carousel-container">
      {banners.map((banner, index) => (
        <div 
          key={banner.id} 
          className={`carousel-slide ${index === currentIndex ? 'active' : ''}`}
        >
          <img src={banner.image} alt={banner.title} className="carousel-image" />
          <div className="carousel-overlay"></div>
          <div className="carousel-content">
            <h2>{banner.title}</h2>
            <p>{banner.subtitle}</p>
            <button className="carousel-btn">{banner.buttonText}</button>
          </div>
        </div>
      ))}
      
      <button className="carousel-nav-btn carousel-prev" onClick={goToPrev}>
        <ChevronLeft size={24} />
      </button>
      <button className="carousel-nav-btn carousel-next" onClick={goToNext}>
        <ChevronRight size={24} />
      </button>

      <div className="carousel-indicators">
        {banners.map((_, index) => (
          <button 
            key={index}
            className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerCarousel;
