import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const ProductCard = ({ product, onAddToWishlist, onQuickView, onAddToCart }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    setIsWishlisted(!isWishlisted);
    onAddToWishlist?.(product);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    onQuickView?.(product);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    onAddToCart?.(product);
  };

  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div 
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative overflow-hidden bg-gray-100 rounded-lg">
          
          {/* Product Image */}
          <div className="aspect-[3/4] w-full">
            <img
              src={isHovered && product.images[1] ? product.images[1] : product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && (
              <Badge className="bg-black text-white text-xs">New</Badge>
            )}
            {product.isOnSale && discountPercentage > 0 && (
              <Badge className="bg-red-500 text-white text-xs">-{discountPercentage}%</Badge>
            )}
            {product.isTrending && (
              <Badge className="bg-gray-800 text-white text-xs">Trending</Badge>
            )}
          </div>

          {/* Wishlist Button */}
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={handleWishlistClick}
          >
            <Heart 
              className={`h-4 w-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} 
            />
          </Button>

          {/* Quick Actions - Show on Hover */}
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex gap-2">
              <Button
                size="sm"
                className="flex-1 bg-black text-white hover:bg-gray-800"
                onClick={handleAddToCart}
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                Add to Bag
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="bg-white/90 hover:bg-white"
                onClick={handleQuickView}
              >
                <Eye className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Low Stock Warning */}
          {product.stock <= 3 && product.stock > 0 && (
            <div className="absolute bottom-0 left-0 right-0 bg-orange-100 text-orange-800 text-xs py-1 px-3">
              Only {product.stock} left in stock
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="mt-4 space-y-2">
          <h3 className="text-sm font-medium text-gray-900 group-hover:text-black">
            {product.name}
          </h3>
          
          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex gap-1">
              {product.colors.slice(0, 4).map((color, index) => (
                <div
                  key={index}
                  className="w-4 h-4 rounded-full border border-gray-200"
                  style={{
                    backgroundColor: color.toLowerCase() === 'cream' ? '#F5F5DC' :
                                   color.toLowerCase() === 'camel' ? '#C19A6B' :
                                   color.toLowerCase() === 'stone' ? '#A8A8A8' :
                                   color.toLowerCase() === 'olive' ? '#808000' :
                                   color.toLowerCase() === 'navy' ? '#000080' :
                                   color.toLowerCase() === 'khaki' ? '#C3B091' :
                                   color.toLowerCase()
                  }}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-xs text-gray-500 self-center">
                  +{product.colors.length - 4}
                </span>
              )}
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-900">
              ${product.price}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-sm text-gray-500 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          {/* Sizes Available */}
          {product.sizes && product.sizes.length > 0 && (
            <p className="text-xs text-gray-500">
              Available in {product.sizes.length} sizes
            </p>
          )}
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;