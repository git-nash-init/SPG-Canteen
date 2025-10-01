import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Package } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { categories, getProductsByCategory } from '@/data/products';

const Categories: React.FC = () => {
  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Shop by <span className="text-gradient">Categories</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive range of products organized by categories. 
            From fresh groceries to household essentials, we have everything you need.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => {
            const productsInCategory = getProductsByCategory(category.id);
            const productCount = productsInCategory.length;
            const inStockCount = productsInCategory.filter(p => p.stock > 0).length;
            const lowStockCount = productsInCategory.filter(p => p.stock > 0 && p.stock <= 10).length;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Link to={`/products?category=${category.id}`}>
                  <Card className="product-card h-full overflow-hidden">
                    <CardContent className="p-8">
                      {/* Category Icon & Info */}
                      <div className="text-center mb-6">
                        <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                          {category.icon}
                        </div>
                        <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                          {category.name}
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          {category.description}
                        </p>
                      </div>

                      {/* Statistics */}
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground flex items-center">
                            <Package className="h-4 w-4 mr-2" />
                            Total Products
                          </span>
                          <Badge variant="secondary">{productCount}</Badge>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">
                            In Stock
                          </span>
                          <Badge 
                            variant="secondary" 
                            className="bg-brand-golden-wheat/20 text-brand-golden-wheat border-brand-golden-wheat/30"
                          >
                            {inStockCount}
                          </Badge>
                        </div>

                        {lowStockCount > 0 && (
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">
                              Low Stock
                            </span>
                            <Badge 
                              variant="secondary" 
                              className="bg-accent/20 text-accent border-accent/30"
                            >
                              {lowStockCount}
                            </Badge>
                          </div>
                        )}
                      </div>

                      {/* Browse Button */}
                      <div className="flex items-center justify-center text-primary group-hover:text-primary/80 font-semibold">
                        <span>Browse {category.name}</span>
                        <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12 space-y-4"
        >
          <h3 className="text-xl font-semibold text-foreground mb-4">
            Can't find what you're looking for?
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center text-primary hover:text-primary/80 font-semibold"
              >
                Browse All Products
                <ArrowRight className="h-4 w-4 ml-2" />
              </motion.div>
            </Link>
            <span className="text-muted-foreground hidden sm:inline">•</span>
            <Link to="/">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center text-primary hover:text-primary/80 font-semibold"
              >
                Back to Home
                <ArrowRight className="h-4 w-4 ml-2" />
              </motion.div>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Categories;