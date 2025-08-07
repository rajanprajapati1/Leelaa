import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { categories, cartItems, wishlistItems, user } from '../data/mock';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-black text-white text-center py-2 text-sm">
        Free shipping on orders over $100 | New arrivals daily
      </div>

      {/* Main Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="relative h-20 flex items-center justify-between">
      
      {/* Left: Mobile Menu Button + Desktop Nav */}
      <div className="flex items-center gap-4">
        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden"
          onClick={() => setIsMenuOpen(true)}
        >
          <Menu className="h-6 w-6" />
        </Button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/${category.slug}`}
              className="text-sm font-semibold text-gray-700 hover:text-black transition-colors"
            >
              {category.name.toUpperCase()}
            </Link>
          ))}
        </nav>
      </div>

      {/* Center: Logo */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
  <Link
    to="/"
    className="text-6xl font-bold text-gray-900"
    style={{ fontFamily: '"Dancing Script", cursive' }}
  >
    Leelaa
  </Link>
</div>


      {/* Right: Icons */}
      <div className="flex items-center space-x-4 ml-auto">
        {/* Search - Mobile */}
        <Button
          variant="ghost"
          size="sm"
          className="lg:hidden"
          onClick={() => navigate('/search')}
        >
          <Search className="h-5 w-5" />
        </Button>

        {/* Desktop Search */}
        <form onSubmit={handleSearch} className="hidden lg:flex items-center max-w-sm">
          <div className="relative w-full">
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
            <Button
              type="submit"
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-full px-3"
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </form>

        {/* User */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(user.isLoggedIn ? '/account' : '/auth')}
        >
          <User className="h-5 w-5" />
        </Button>

        {/* Wishlist */}
        <Button
          variant="ghost"
          size="sm"
          className="relative"
          onClick={() => navigate('/wishlist')}
        >
          <Heart className="h-5 w-5" />
          {wishlistItems.length > 0 && (
            <Badge
              variant="secondary"
              className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs bg-black text-white flex items-center justify-center"
            >
              {wishlistItems.length}
            </Badge>
          )}
        </Button>

        {/* Cart */}
        <Button
          variant="ghost"
          size="sm"
          className="relative"
          onClick={() => navigate('/cart')}
        >
          <ShoppingBag className="h-5 w-5" />
          {cartItems.length > 0 && (
            <Badge
              variant="secondary"
              className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs bg-black text-white flex items-center justify-center"
            >
              {cartItems.length}
            </Badge>
          )}
        </Button>
      </div>
    </div>
  </div>
</header>

    </>
  );
};

export default Header;