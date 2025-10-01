import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { useCart, Product } from '@/contexts/CartContext';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { addItem } = useCart();

  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 10;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <Card className={`bg-white dark:bg-dark-charcoal/10 border-light-grey/20 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 h-full overflow-hidden ${isOutOfStock ? 'opacity-60' : ''}`}>
        <div className="relative">
          {/* Product Image */}
          <div className="aspect-square bg-muted/20 overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = `https://images.unsplash.com/photo-1506617420156-8e4536971650?w=300&h=300&fit=crop&crop=center&q=80`;
              }}
            />
          </div>

          {/* Stock Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {isOutOfStock && (
              <Badge variant="destructive" className="text-xs">
                Out of Stock
              </Badge>
            )}
            {isLowStock && !isOutOfStock && (
              <Badge variant="secondary" className="text-xs bg-coral-orange/20 text-coral-orange">
                Low Stock
              </Badge>
            )}
            {product.featured && (
              <Badge className="text-xs bg-mint-green text-dark-charcoal">
                Featured
              </Badge>
            )}
          </div>

          {/* Quick Actions */}
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="flex flex-col gap-2">
              <Link to={`/products/${product.id}`}>
                <Button size="sm" variant="secondary" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                  <Eye className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <CardContent className="p-4">
          <div className="space-y-2">
            <h3 className="font-semibold text-dark-charcoal dark:text-light-grey group-hover:text-vibrant-blue transition-colors line-clamp-1">
              {product.name}
            </h3>
            <p className="text-sm text-dark-charcoal/70 dark:text-light-grey/70 line-clamp-2">
              {product.description}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-vibrant-blue">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-xs text-dark-charcoal/60 dark:text-light-grey/60">
                Stock: {product.stock}
              </span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <Button 
            onClick={() => addItem(product)}
            disabled={isOutOfStock}
            className="w-full btn-primary"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default ProductCard;