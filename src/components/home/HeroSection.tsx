import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ShoppingBag, Clock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import spgLogo from '@/assets/spg-logo.png';

const HeroSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const features = [
    {
      icon: ShoppingBag,
      title: 'Fresh Products',
      description: 'Quality guaranteed'
    },
    {
      icon: Clock,
      title: 'Quick Service',
      description: 'Fast checkout'
    },
    {
      icon: Shield,
      title: 'Trusted Store',
      description: 'Secure shopping'
    }
  ];

  return (
    <section className="hero-section animate-gradient">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container-responsive relative z-10">
        <div className="hero-content">
          {/* Logo Animation */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img 
              src={spgLogo} 
              alt="SPG Canteen" 
              className="hero-logo"
            />
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hero-title"
          >
            Welcome to{' '}
            <span className="text-coral-orange font-extrabold">SPG Canteen</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hero-subtitle mb-8 sm:mb-10"
          >
            Your trusted local grocery store for fresh products, quality essentials, 
            and exceptional service. Shop smart, live better.
          </motion.p>

          {/* Search Bar - Now properly contained */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="w-full mb-8 sm:mb-10"
          >
            <form onSubmit={handleSearch} className="search-bar">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-0">
                <div className="flex items-center flex-1">
                  <Search className="h-4 w-4 sm:h-5 sm:w-5 text-dark-charcoal/60 mr-2 sm:mr-3 flex-shrink-0" />
                  <Input
                    type="text"
                    placeholder="Search groceries, snacks, beverages..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 border-0 bg-transparent focus:ring-0 text-sm sm:text-base md:text-lg text-dark-charcoal placeholder:text-dark-charcoal/60"
                  />
                </div>
                <Button 
                  type="submit" 
                  className="btn-primary sm:ml-4 shrink-0"
                  size="sm"
                >
                  <Search className="h-4 w-4 sm:hidden mr-2" />
                  Search
                </Button>
              </div>
            </form>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex-responsive justify-center mb-12 sm:mb-16"
          >
            <Button 
              onClick={() => navigate('/products')}
              size="lg"
              className="btn-primary w-full sm:w-auto"
            >
              <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
              Shop Now
            </Button>
            <Button 
              onClick={() => navigate('/categories')}
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-vibrant-blue w-full sm:w-auto font-semibold transition-all duration-200"
            >
              Browse Categories
            </Button>
          </motion.div>

          {/* Features Section - Now properly positioned */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="hero-features"
          >
            <div className="grid-responsive-3 max-w-4xl mx-auto">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.4 + index * 0.2 }}
                  className="text-center text-dark-charcoal dark:text-light-grey p-4 rounded-lg bg-white/10 dark:bg-dark-charcoal/20 backdrop-blur-sm border border-light-grey/20 card-hover"
                >
                  <feature.icon className="h-6 w-6 sm:h-8 sm:w-8 mx-auto mb-2 sm:mb-3 text-coral-orange" />
                  <h3 className="font-semibold text-dark-charcoal dark:text-light-grey mb-1 text-sm sm:text-base">{feature.title}</h3>
                  <p className="text-xs sm:text-sm opacity-80">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;