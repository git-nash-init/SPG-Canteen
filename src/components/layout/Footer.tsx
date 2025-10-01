import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import spgLogo from '@/assets/spg-logo.png';

const Footer: React.FC = () => {
  const footerLinks = {
    'Shop': [
      { name: 'All Products', path: '/products' },
      { name: 'Categories', path: '/categories' },
      { name: 'New Arrivals', path: '/products?filter=new' },
      { name: 'Best Sellers', path: '/products?filter=popular' },
    ],
    'Account': [
      { name: 'Sign In', path: '/login' },
      { name: 'Create Account', path: '/signup' },
      { name: 'Your Cart', path: '/cart' },
      { name: 'Track Order', path: '/orders' },
    ],
    'Help': [
      { name: 'Contact Us', path: '/contact' },
      { name: 'FAQ', path: '/faq' },
      { name: 'Shipping Info', path: '/shipping' },
      { name: 'Returns', path: '/returns' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className="bg-dark-charcoal border-t border-light-grey/20 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-3 mb-4">
              <img src={spgLogo} alt="SPG Canteen" className="h-12 w-12" />
              <span className="text-2xl font-bold text-light-grey">SPG Canteen</span>
            </Link>
            <p className="text-light-grey/80 mb-4 max-w-md">
              Your trusted local grocery store providing fresh products, quality essentials, 
              and exceptional service to our community since day one.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2 text-sm text-light-grey/70">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>123 Main Street, Your City, State 12345</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>info@spgcanteen.com</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-light-grey mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-light-grey/70 hover:text-vibrant-blue transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-light-grey/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-light-grey/70 mb-4 md:mb-0">
            © 2024 SPG Canteen. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex space-x-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="text-light-grey/70 hover:text-vibrant-blue transition-colors p-2 hover:bg-light-grey/10 rounded-lg"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;