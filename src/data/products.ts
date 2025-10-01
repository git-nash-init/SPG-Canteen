export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  description: string;
  featured?: boolean;
}

export const categories = [
  { id: 'groceries', name: 'Groceries', icon: '🛒', description: 'Fresh and daily essentials' },
  { id: 'snacks', name: 'Snacks', icon: '🍿', description: 'Tasty treats and snacks' },
  { id: 'beverages', name: 'Beverages', icon: '🥤', description: 'Refreshing drinks' },
  { id: 'dairy', name: 'Dairy', icon: '🥛', description: 'Fresh dairy products' },
  { id: 'bakery', name: 'Bakery', icon: '🍞', description: 'Fresh baked goods' },
  { id: 'household', name: 'Household', icon: '🧽', description: 'Home care essentials' },
  { id: 'personal-care', name: 'Personal Care', icon: '🧴', description: 'Health and beauty' },
  { id: 'shoes', name: 'Shoes', icon: '👟', description: 'Footwear collection' },
];

export const sampleProducts: Product[] = [
  // Groceries
  {
    id: '1',
    name: 'Fresh Bananas',
    price: 2.99,
    image: '/api/placeholder/300/300',
    category: 'groceries',
    stock: 50,
    description: 'Fresh, ripe bananas perfect for snacking or baking.',
    featured: true,
  },
  {
    id: '2',
    name: 'Organic Apples',
    price: 4.99,
    image: '/api/placeholder/300/300',
    category: 'groceries',
    stock: 30,
    description: 'Crisp organic apples, locally sourced.',
  },
  {
    id: '3',
    name: 'Fresh Spinach',
    price: 3.49,
    image: '/api/placeholder/300/300',
    category: 'groceries',
    stock: 25,
    description: 'Fresh baby spinach leaves, perfect for salads.',
  },
  
  // Snacks
  {
    id: '4',
    name: 'Potato Chips',
    price: 1.99,
    image: '/api/placeholder/300/300',
    category: 'snacks',
    stock: 100,
    description: 'Crispy potato chips with a perfect crunch.',
    featured: true,
  },
  {
    id: '5',
    name: 'Mixed Nuts',
    price: 6.99,
    image: '/api/placeholder/300/300',
    category: 'snacks',
    stock: 40,
    description: 'Premium mix of roasted nuts.',
  },
  {
    id: '6',
    name: 'Chocolate Cookies',
    price: 3.99,
    image: '/api/placeholder/300/300',
    category: 'snacks',
    stock: 60,
    description: 'Delicious chocolate chip cookies.',
  },

  // Beverages  
  {
    id: '7',
    name: 'Orange Juice',
    price: 3.99,
    image: '/api/placeholder/300/300',
    category: 'beverages',
    stock: 35,
    description: '100% pure orange juice, no added sugar.',
    featured: true,
  },
  {
    id: '8',
    name: 'Sparkling Water',
    price: 1.49,
    image: '/api/placeholder/300/300',
    category: 'beverages',
    stock: 80,
    description: 'Refreshing sparkling water with natural minerals.',
  },
  {
    id: '9',
    name: 'Coffee Beans',
    price: 12.99,
    image: '/api/placeholder/300/300',
    category: 'beverages',
    stock: 20,
    description: 'Premium arabica coffee beans, medium roast.',
  },

  // Dairy
  {
    id: '10',
    name: 'Whole Milk',
    price: 2.49,
    image: '/api/placeholder/300/300',
    category: 'dairy',
    stock: 45,
    description: 'Fresh whole milk from local farms.',
  },
  {
    id: '11',
    name: 'Greek Yogurt',
    price: 4.99,
    image: '/api/placeholder/300/300',
    category: 'dairy',
    stock: 30,
    description: 'Creamy Greek yogurt, high in protein.',
    featured: true,
  },
  {
    id: '12',
    name: 'Cheddar Cheese',
    price: 5.99,
    image: '/api/placeholder/300/300',
    category: 'dairy',
    stock: 25,
    description: 'Sharp cheddar cheese, aged to perfection.',
  },

  // Bakery
  {
    id: '13',
    name: 'Fresh Bread',
    price: 2.99,
    image: '/api/placeholder/300/300',
    category: 'bakery',
    stock: 15,
    description: 'Freshly baked whole wheat bread.',
  },
  {
    id: '14',
    name: 'Croissants',
    price: 6.99,
    image: '/api/placeholder/300/300',
    category: 'bakery',
    stock: 20,
    description: 'Buttery, flaky croissants baked daily.',
  },
  {
    id: '15',
    name: 'Bagels',
    price: 4.99,
    image: '/api/placeholder/300/300',
    category: 'bakery',
    stock: 30,
    description: 'Fresh bagels with sesame seeds.',
  },

  // Household
  {
    id: '16',
    name: 'Dish Soap',
    price: 2.99,
    image: '/api/placeholder/300/300',
    category: 'household',
    stock: 50,
    description: 'Effective dish soap that cuts through grease.',
  },
  {
    id: '17',
    name: 'Paper Towels',
    price: 5.99,
    image: '/api/placeholder/300/300',
    category: 'household',
    stock: 40,
    description: 'Absorbent paper towels for all your needs.',
  },
  {
    id: '18',
    name: 'Laundry Detergent',
    price: 8.99,
    image: '/api/placeholder/300/300',
    category: 'household',
    stock: 25,
    description: 'Powerful laundry detergent for clean clothes.',
  },

  // Personal Care
  {
    id: '19',
    name: 'Shampoo',
    price: 6.99,
    image: '/api/placeholder/300/300',
    category: 'personal-care',
    stock: 35,
    description: 'Nourishing shampoo for all hair types.',
  },
  {
    id: '20',
    name: 'Toothpaste',
    price: 3.99,
    image: '/api/placeholder/300/300',
    category: 'personal-care',
    stock: 60,
    description: 'Fluoride toothpaste for healthy teeth.',
  },
  {
    id: '21',
    name: 'Body Wash',
    price: 4.99,
    image: '/api/placeholder/300/300',
    category: 'personal-care',
    stock: 40,
    description: 'Moisturizing body wash with natural ingredients.',
  },

  // Shoes
  {
    id: '22',
    name: 'Running Shoes',
    price: 79.99,
    image: '/api/placeholder/300/300',
    category: 'shoes',
    stock: 15,
    description: 'Comfortable running shoes with great support.',
    featured: true,
  },
  {
    id: '23',
    name: 'Casual Sneakers',
    price: 59.99,
    image: '/api/placeholder/300/300',
    category: 'shoes',
    stock: 20,
    description: 'Stylish casual sneakers for everyday wear.',
  },
  {
    id: '24',
    name: 'Sandals',
    price: 24.99,
    image: '/api/placeholder/300/300',
    category: 'shoes',
    stock: 25,
    description: 'Comfortable sandals perfect for summer.',
  },
];

export const getFeaturedProducts = () => sampleProducts.filter(product => product.featured);
export const getProductsByCategory = (categoryId: string) => sampleProducts.filter(product => product.category === categoryId);
export const searchProducts = (query: string) => sampleProducts.filter(product => 
  product.name.toLowerCase().includes(query.toLowerCase()) ||
  product.description.toLowerCase().includes(query.toLowerCase()) ||
  product.category.toLowerCase().includes(query.toLowerCase())
);