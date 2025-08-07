import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const Footer = () => {
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Mock newsletter signup
    alert('Thank you for subscribing to our newsletter!');
    e.target.reset();
  };

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Newsletter Section */}
        <div className="py-12 border-b border-gray-200">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Stay in the loop
            </h3>
            <p className="text-gray-600 mb-6">
              Be the first to know about new arrivals and exclusive offers
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                required
                className="flex-1"
              />
              <Button type="submit" className="bg-black text-white hover:bg-gray-800">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <Link
               to="/"
               className="text-6xl font-bold text-gray-900"
               style={{ fontFamily: '"Dancing Script", cursive' }}
             >
               Leelaa
             </Link>
            <p className="text-gray-600 mb-6 max-w-md">
              Discover timeless fashion with our carefully curated collection of premium clothing and accessories. Quality, style, and sustainability at the heart of everything we do.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="p-2">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-medium text-gray-900 mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-black text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-gray-600 hover:text-black text-sm">
                  FAQ & Help
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-gray-600 hover:text-black text-sm">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-gray-600 hover:text-black text-sm">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link to="/size-guide" className="text-gray-600 hover:text-black text-sm">
                  Size Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-medium text-gray-900 mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-600 hover:text-black text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-gray-600 hover:text-black text-sm">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/sustainability" className="text-gray-600 hover:text-black text-sm">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link to="/press" className="text-gray-600 hover:text-black text-sm">
                  Press
                </Link>
              </li>
              <li>
                <Link to="/stores" className="text-gray-600 hover:text-black text-sm">
                  Store Locator
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-wrap gap-6 mb-4 md:mb-0">
            <Link to="/privacy" className="text-sm text-gray-600 hover:text-black">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm text-gray-600 hover:text-black">
              Terms & Conditions
            </Link>
            <Link to="/cookies" className="text-sm text-gray-600 hover:text-black">
              Cookie Policy
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <select className="text-sm bg-transparent border-none">
              <option>🇺🇸 USD</option>
              <option>🇪🇺 EUR</option>
              <option>🇬🇧 GBP</option>
            </select>
            <select className="text-sm bg-transparent border-none">
              <option>English</option>
              <option>Français</option>
              <option>Español</option>
            </select>
          </div>
        </div>

        {/* Copyright */}
        <div className="py-4 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Leelaa. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;