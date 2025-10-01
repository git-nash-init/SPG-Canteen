import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categories } from '@/data/products';

const CategoryGrid: React.FC = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-dark-charcoal dark:text-light-grey mb-4">
            Shop by <span className="text-vibrant-blue">Category</span>
          </h2>
          <p className="text-lg text-dark-charcoal/80 dark:text-light-grey/80 max-w-2xl mx-auto">
            Discover our wide range of products organized by categories for your convenience
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <Link to={`/products?category=${category.id}`}>
                <div className="category-card">
                  {/* Category Icon */}
                  <div className="text-4xl md:text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>

                  {/* Category Info */}
                  <div className="space-y-2">
                    <h3 className="text-lg md:text-xl font-semibold text-dark-charcoal dark:text-light-grey group-hover:text-vibrant-blue transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-dark-charcoal/70 dark:text-light-grey/70">
                      {category.description}
                    </p>
                  </div>

                  {/* Arrow Icon */}
                  <div className="mt-4 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="h-5 w-5 text-vibrant-blue group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/categories"
            className="inline-flex items-center text-vibrant-blue hover:text-vibrant-blue/80 font-semibold text-lg group"
          >
            View All Categories
            <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CategoryGrid;