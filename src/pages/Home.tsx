import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import CategoryGrid from '@/components/home/CategoryGrid';
import FeaturedProducts from '@/components/home/FeaturedProducts';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <div className="bg-background">
        <CategoryGrid />
        <FeaturedProducts />
      </div>
    </div>
  );
};

export default Home;