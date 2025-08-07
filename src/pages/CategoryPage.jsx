import React, { useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Filter, Grid, List, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Checkbox } from '../components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/mock';

const CategoryPage = ({ category: categoryProp }) => {
  const { category: categoryParam } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid-4'); // grid-2, grid-3, grid-4, list
  const [sortBy, setSortBy] = useState('newest');

  const category = categoryProp || categoryParam;
  
  // Filters state
  const [filters, setFilters] = useState({
    sizes: [],
    colors: [],
    priceRange: { min: 0, max: 1000 },
    brands: [],
    inStock: false
  });

  // Get category info
  const categoryInfo = categories.find(cat => cat.slug === category) || {
    name: category === 'new-in' ? 'New In' : 
          category === 'trending' ? 'Trending' : 
          category === 'editors-picks' ? "Editors' Picks" : 'Products',
    slug: category
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Filter by category
    if (category === 'new-in') {
      filtered = filtered.filter(p => p.isNew);
    } else if (category === 'trending') {
      filtered = filtered.filter(p => p.isTrending);
    } else if (category === 'sale') {
      filtered = filtered.filter(p => p.isOnSale);
    } else if (category && category !== 'all') {
      filtered = filtered.filter(p => p.category === category);
    }

    // Apply other filters
    if (filters.sizes.length > 0) {
      filtered = filtered.filter(p => 
        p.sizes && p.sizes.some(size => filters.sizes.includes(size))
      );
    }

    if (filters.colors.length > 0) {
      filtered = filtered.filter(p => 
        p.colors && p.colors.some(color => filters.colors.includes(color))
      );
    }

    if (filters.inStock) {
      filtered = filtered.filter(p => p.stock > 0);
    }

    filtered = filtered.filter(p => 
      p.price >= filters.priceRange.min && p.price <= filters.priceRange.max
    );

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }

    return filtered;
  }, [category, filters, sortBy]);

  // Get unique values for filters
  const availableSizes = [...new Set(products.flatMap(p => p.sizes || []))];
  const availableColors = [...new Set(products.flatMap(p => p.colors || []))];

  const handleFilterChange = (filterType, value, checked) => {
    setFilters(prev => {
      const newFilters = { ...prev };
      if (checked) {
        newFilters[filterType] = [...newFilters[filterType], value];
      } else {
        newFilters[filterType] = newFilters[filterType].filter(item => item !== value);
      }
      return newFilters;
    });
  };

  const clearFilters = () => {
    setFilters({
      sizes: [],
      colors: [],
      priceRange: { min: 0, max: 1000 },
      brands: [],
      inStock: false
    });
  };

  const getGridCols = () => {
    switch (viewMode) {
      case 'grid-2': return 'grid-cols-1 sm:grid-cols-2';
      case 'grid-3': return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
      case 'grid-4': return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
      case 'list': return 'grid-cols-1';
      default: return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
    }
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
      
      {/* Category Header */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
            {categoryInfo.name}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our carefully curated selection of premium fashion pieces
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Toolbar */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8 pb-6 border-b border-gray-200">
          
          {/* Left side - Results count and filters */}
          <div className="flex items-center gap-4">
            <p className="text-sm text-gray-600">
              {filteredProducts.length} products
            </p>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>

            {/* Active filters */}
            {(filters.sizes.length > 0 || filters.colors.length > 0 || filters.inStock) && (
              <div className="flex items-center gap-2 flex-wrap">
                {filters.sizes.map(size => (
                  <Badge key={size} variant="secondary" className="text-xs">
                    Size: {size}
                    <button
                      onClick={() => handleFilterChange('sizes', size, false)}
                      className="ml-1 text-gray-400 hover:text-gray-600"
                    >
                      ×
                    </button>
                  </Badge>
                ))}
                {filters.colors.map(color => (
                  <Badge key={color} variant="secondary" className="text-xs">
                    {color}
                    <button
                      onClick={() => handleFilterChange('colors', color, false)}
                      className="ml-1 text-gray-400 hover:text-gray-600"
                    >
                      ×
                    </button>
                  </Badge>
                ))}
                <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs">
                  Clear all
                </Button>
              </div>
            )}
          </div>

          {/* Right side - Sort and view options */}
          <div className="flex items-center gap-4">
            
            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="name">Name</SelectItem>
              </SelectContent>
            </Select>

            {/* View Mode */}
            <div className="hidden md:flex items-center gap-1 border border-gray-200 rounded-md">
              <Button
                variant={viewMode === 'grid-2' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid-2')}
                className="p-2"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'grid-3' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid-3')}
                className="p-2"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'grid-4' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid-4')}
                className="p-2"
              >
                <Grid className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          
          {/* Sidebar Filters - Desktop */}
          <div className={`w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="sticky top-24">
              
              {/* Sizes */}
              <div className="mb-8">
                <h3 className="font-medium text-gray-900 mb-4">Size</h3>
                <div className="space-y-2">
                  {availableSizes.map(size => (
                    <label key={size} className="flex items-center">
                      <Checkbox
                        checked={filters.sizes.includes(size)}
                        onCheckedChange={(checked) => 
                          handleFilterChange('sizes', size, checked)
                        }
                      />
                      <span className="ml-2 text-sm text-gray-600">{size}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="mb-8">
                <h3 className="font-medium text-gray-900 mb-4">Color</h3>
                <div className="space-y-2">
                  {availableColors.map(color => (
                    <label key={color} className="flex items-center">
                      <Checkbox
                        checked={filters.colors.includes(color)}
                        onCheckedChange={(checked) => 
                          handleFilterChange('colors', color, checked)
                        }
                      />
                      <span className="ml-2 text-sm text-gray-600">{color}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="mb-8">
                <h3 className="font-medium text-gray-900 mb-4">Availability</h3>
                <label className="flex items-center">
                  <Checkbox
                    checked={filters.inStock}
                    onCheckedChange={(checked) => 
                      setFilters(prev => ({ ...prev, inStock: checked }))
                    }
                  />
                  <span className="ml-2 text-sm text-gray-600">In stock</span>
                </label>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className={`grid ${getGridCols()} gap-6`}>
                {filteredProducts.map(product => (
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
              <div className="text-center py-16">
                <p className="text-gray-500 mb-4">No products found matching your criteria</p>
                <Button onClick={clearFilters}>Clear filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;