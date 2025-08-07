import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, Clock, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import ProductCard from '../components/ProductCard';
import { products } from '../data/mock';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [searchResults, setSearchResults] = useState([]);
  const [recentSearches, setRecentSearches] = useState(['blazer', 'wool coat', 'trousers']);
  const [isLoading, setIsLoading] = useState(false);

  const trendingSearches = ['minimalist coat', 'structured blazer', 'wide leg pants', 'cashmere sweater'];
  const popularCategories = ['Women', 'Men', 'New In', 'Sale'];

  useEffect(() => {
    const query = searchParams.get('q');
    if (query) {
      setSearchQuery(query);
      performSearch(query);
    }
  }, [searchParams]);

  const performSearch = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);
    
    // Mock search delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Search logic
    const results = products.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description?.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase()) ||
      product.subcategory?.toLowerCase().includes(query.toLowerCase()) ||
      (product.colors && product.colors.some(color => 
        color.toLowerCase().includes(query.toLowerCase())
      ))
    );

    setSearchResults(results);
    setIsLoading(false);

    // Add to recent searches if not already there
    if (query.trim() && !recentSearches.includes(query.trim().toLowerCase())) {
      setRecentSearches(prev => [query.trim().toLowerCase(), ...prev.slice(0, 4)]);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchParams({ q: searchQuery });
      performSearch(searchQuery);
    }
  };

  const handleQuickSearch = (query) => {
    setSearchQuery(query);
    setSearchParams({ q: query });
    performSearch(query);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setSearchParams({});
  };

  const removeRecentSearch = (searchToRemove) => {
    setRecentSearches(prev => prev.filter(search => search !== searchToRemove));
  };

  const handleAddToWishlist = (product) => {
    console.log('Added to wishlist:', product);
  };

  const handleQuickView = (product) => {
    console.log('Quick view:', product);
  };

  const handleAddToCart = (product) => {
    console.log('Added to cart:', product);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Search Header */}
        <div className="mb-8">
          <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search for products, categories, colors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-12 h-14 text-lg"
              />
              {searchQuery && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={clearSearch}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </form>
        </div>

        {/* Search Results */}
        {searchQuery && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-light text-gray-900">
                {isLoading ? 'Searching...' : `Search results for "${searchQuery}"`}
              </h2>
              {!isLoading && searchResults.length > 0 && (
                <p className="text-gray-600">{searchResults.length} products found</p>
              )}
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-gray-200 aspect-[3/4] rounded-lg mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : searchResults.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {searchResults.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToWishlist={handleAddToWishlist}
                    onQuickView={handleQuickView}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">No results found</h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your search terms or browse our categories
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {popularCategories.map((category) => (
                    <Button
                      key={category}
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuickSearch(category)}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Search Suggestions - Show when no active search */}
        {!searchQuery && (
          <div className="space-y-8">
            
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Searches
                </h3>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((search, index) => (
                    <div key={index} className="flex items-center gap-1">
                      <Badge
                        variant="secondary"
                        className="cursor-pointer hover:bg-gray-200"
                        onClick={() => handleQuickSearch(search)}
                      >
                        {search}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeRecentSearch(search)}
                        className="p-1 h-6 w-6 text-gray-400 hover:text-gray-600"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Trending Searches */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Trending Searches
              </h3>
              <div className="flex flex-wrap gap-2">
                {trendingSearches.map((search, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="cursor-pointer hover:bg-gray-50"
                    onClick={() => handleQuickSearch(search)}
                  >
                    {search}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Popular Categories */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Popular Categories</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {popularCategories.map((category, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-16 text-lg"
                    onClick={() => handleQuickSearch(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Featured Products */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-6">You might like</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.slice(0, 4).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToWishlist={handleAddToWishlist}
                    onQuickView={handleQuickView}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;