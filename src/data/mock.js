// Mock data for the eCommerce fashion website

export const collections = [
  {
    id: 1,
    name: "New In",
    description: "Latest arrivals for the season",
    image: "https://images.pexels.com/photos/33100800/pexels-photo-33100800.jpeg",
    slug: "new-in"
  },
  {
    id: 2,
    name: "Trending",
    description: "Most popular items this week",
    image: "https://images.pexels.com/photos/31705642/pexels-photo-31705642.jpeg",
    slug: "trending"
  },
  {
    id: 3,
    name: "Editors' Picks",
    description: "Curated selections from our team",
    image: "https://images.pexels.com/photos/7203744/pexels-photo-7203744.jpeg",
    slug: "editors-picks"
  }
];

export const categories = [
  {
    id: 1,
    name: "Women",
    slug: "women",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=800&fit=crop&crop=center",
    subcategories: ["Dresses", "Tops", "Bottoms", "Outerwear", "Shoes", "Accessories"]
  },
  {
    id: 2,
    name: "Men",
    slug: "men",
    image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&h=800&fit=crop&crop=center",
    subcategories: ["Shirts", "T-shirts", "Pants", "Jackets", "Shoes", "Accessories"]
  },
  {
    id: 4,
    name: "Sale",
    slug: "sale",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=800&fit=crop&crop=center",
    subcategories: ["Women", "Men", "Kids"]
  }
];

export const products = [
  {
    id: 1,
    name: "Green Hoddie",
    price: 299,
    originalPrice: 399,
    category: "women",
    subcategory: "Outerwear",
    images: [
      "https://images.pexels.com/photos/4145039/pexels-photo-4145039.jpeg",
      "https://images.pexels.com/photos/4144693/pexels-photo-4144693.jpeg",
    ],
    colors: ["Black", "Camel", "Grey"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "A timeless wool coat with clean lines and minimal detailing. Perfect for layering over any outfit.",
    isNew: true,
    isTrending: false,
    isOnSale: true,
    stock: 15,
    sku: "WC001"
  },
  {
    id: 2,
    name: "Structured Blazer",
    price: 189,
    category: "women",
    subcategory: "Outerwear",
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=800&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=800&fit=crop&crop=top"
    ],
    colors: ["Black", "Navy", "Stone"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Sharp tailoring meets contemporary style in this versatile blazer.",
    isNew: true,
    isTrending: true,
    isOnSale: false,
    stock: 8,
    sku: "BL002"
  },
  {
    id: 3,
    name: "Wide-Leg Trousers",
    price: 129,
    category: "women",
    subcategory: "Bottoms",
    images: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=800&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=800&fit=crop&crop=top"
    ],
    colors: ["Black", "Cream", "Olive"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Effortlessly elegant wide-leg trousers with a high waist and flowing silhouette.",
    isNew: false,
    isTrending: true,
    isOnSale: false,
    stock: 12,
    sku: "TR003"
  },
  {
    id: 4,
    name: "Black Oversized Blazer",
    price: 249,
    category: "women",
    subcategory: "Blazer",
    images: [
      "https://images.pexels.com/photos/8543063/pexels-photo-8543063.jpeg",
      "https://images.pexels.com/photos/8543070/pexels-photo-8543070.jpeg"
    ],
    colors: ["Cream", "Grey", "Camel"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Luxuriously soft cashmere in a relaxed fit. An investment piece for your wardrobe.",
    isNew: false,
    isTrending: false,
    isOnSale: false,
    stock: 6,
    sku: "CS004"
  },
  {
    id: 5,
    name: "Cotton Oxford Shirt",
    price: 89,
    category: "men",
    subcategory: "Shirts",
    images: [
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&h=800&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&h=800&fit=crop&crop=top"
    ],
    colors: ["White", "Blue", "Grey"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Classic oxford shirt in premium cotton with button-down collar.",
    isNew: true,
    isTrending: false,
    isOnSale: false,
    stock: 20,
    sku: "OS005"
  },
  {
    id: 6,
    name: "Tailored Chinos",
    price: 119,
    category: "men",
    subcategory: "Pants",
    images: [
      "https://ca.34heritage.com/cdn/shop/files/2T56ZzOPWqXN748DnjVogmLGqnBhAxUgwImlO1V3.jpg?v=1724704778",
      "https://www.thecloakroom.com.au/cdn/shop/files/Tailored-Chinos-Custom-Made.png?v=1719194989&width=1080"
    ],
    colors: ["Navy", "Khaki", "Olive"],
    sizes: ["30", "32", "34", "36", "38"],
    description: "Modern chinos with a tailored fit and premium cotton blend.",
    isNew: false,
    isTrending: true,
    isOnSale: false,
    stock: 15,
    sku: "CH006"
  },{
    id: 8,
    name: 'Silk Midi Dress',
    price: 299,
    originalPrice: 399,
    category: 'women',
    subcategory: 'Dresses',
    images: [
      'https://images.pexels.com/photos/10256492/pexels-photo-10256492.jpeg',
      'https://images.pexels.com/photos/17653777/pexels-photo-17653777.jpeg'
    ],
    colors: ['Black', 'Navy', 'Cream'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Elegantly crafted silk midi dress perfect for both day and evening occasions.',
    isNew: true,
    isTrending: true
  },
  {
    id: '7',
    name: 'High-Waist Tailored Trousers',
    price: 159,
    category: 'women',
    subcategory: 'Bottoms',
    images: [
      `https://assets.myntassets.com/w_412,q_60,dpr_2,fl_progressive/assets/images/10373889/2019/8/13/8cfc8353-26be-488d-8c9d-39f2f4d905c01565686202903-HM-Men-Beige-Solid-Cotton-Chinos-Slim-Fit-4741565686202256-1.jpg`,
      'https://www.crossjeans.com/cdn/shop/files/E_120_015_cross_jeans_null_1_1445x.jpg?v=1747905156'
    ],
    colors: ['Black', 'Navy', 'Camel'],
    sizes: ['24', '26', '28', '30', '32'],
    description: 'Classic high-waist trousers with a tailored fit.',
    isNew: true
  },
  {
    id: '9',
    name: 'Wool Blend Coat',
    price: 449,
    originalPrice: 599,
    category: 'women',
    subcategory: 'Outerwear',
    images: [
      'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=1000&fit=crop'
    ],
    colors: ['Black', 'Camel', 'Grey'],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Timeless wool blend coat with minimalist silhouette.'
  },
  {
    id: '10',
    name: 'Leather Ankle Boots',
    price: 279,
    category: 'women',
    subcategory: 'Shoes',
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=1000&fit=crop'
    ],
    colors: ['Black', 'Tan', 'Dark Brown'],
    sizes: ['35', '36', '37', '38', '39', '40', '41'],
    description: 'Premium leather ankle boots with block heel.'
  },

  // Men's Collection
  {
    id: '11',
    name: 'Oxford Cotton Shirt',
    price: 89,
    category: 'men',
    subcategory: 'Shirts',
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=800&h=1000&fit=crop'
    ],
    colors: ['White', 'Light Blue', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Classic oxford cotton shirt with modern fit.',
    isNew: true
  },
  {
    id: '12',
    name: 'Slim Fit Chinos',
    price: 129,
    category: 'men',
    subcategory: 'Pants',
    images: [
      'https://image.hm.com/assets/hm/f0/6e/f06e936f71ec45614e2977cc9508d6e5552e1b8b.jpg?imwidth=2160',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&h=1000&fit=crop',
    ],
    colors: ['Khaki', 'Navy', 'Olive', 'Black'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    description: 'Contemporary slim-fit chinos in premium cotton.',
    isTrending: true
  },
  {
    id: '13',
    name: 'Merino Wool Blazer',
    price: 399,
    category: 'men',
    subcategory: 'Outerwear',
    images: [
      'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&h=1000&fit=crop'
    ],
    colors: ['Navy', 'Charcoal', 'Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Sophisticated merino wool blazer with contemporary cut.'
  },
  {
    id: '14',
    name: 'Leather Derby Shoes',
    price: 329,
    category: 'men',
    subcategory: 'Shoes',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=1000&fit=crop'
    ],
    colors: ['Black', 'Brown', 'Tan'],
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
    description: 'Handcrafted leather derby shoes with classic design.'
  },

  // Accessories
  {
    id: '15',
    name: 'Structured Leather Tote',
    price: 349,
    category: 'accessories',
    subcategory: 'Bags',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=1000&fit=crop'
    ],
    colors: ['Black', 'Tan', 'Cream'],
    sizes: ['One Size'],
    description: 'Minimalist leather tote with clean lines.',
    isNew: true
  },
  {
    id: '16',
    name: 'Gold Chain Necklace',
    price: 159,
    category: 'accessories',
    subcategory: 'Jewelry',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=1000&fit=crop'
    ],
    colors: ['Gold', 'Silver'],
    sizes: ['One Size'],
    description: 'Delicate gold chain necklace with modern appeal.'
  },
  {
    id: '17',
    name: 'Classic Aviator Sunglasses',
    price: 199,
    category: 'accessories',
    subcategory: 'Sunglasses',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&h=1000&fit=crop'
    ],
    colors: ['Black', 'Gold', 'Silver'],
    sizes: ['One Size'],
    description: 'Timeless aviator sunglasses with premium lenses.'
  }
];

export const heroSlides = [
  {
    id: 1,
    title: "New Season Essentials",
    subtitle: "Discover timeless pieces for your wardrobe",
    image: "https://images.pexels.com/photos/9821919/pexels-photo-9821919.jpeg",
    cta: "Shop Now",
    link: "/women"
  },
  {
    id: 2,
    title: "Minimalist Luxury",
    subtitle: "Clean lines, premium materials",
    image: "https://images.pexels.com/photos/6770917/pexels-photo-6770917.jpeg",
    cta: "Explore",
    link: "/men"
  }
];

export const user = {
  id: 1,
  name: "Alex Thompson",
  email: "alex@example.com",
  isLoggedIn: false
};

export const cartItems = [
  {
    id: 1,
    productId: 1,
    name: "Minimalist Wool Coat",
    price: 299,
    image: "https://images.pexels.com/photos/33100800/pexels-photo-33100800.jpeg",
    color: "Black",
    size: "M",
    quantity: 1
  }
];

export const wishlistItems = [
  {
    id: 2,
    productId: 2,
    name: "Structured Blazer",
    price: 189,
    image: "https://images.pexels.com/photos/6770917/pexels-photo-6770917.jpeg"
  }
];
