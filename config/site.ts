import { Truck, Shield, RefreshCw, Sparkles, Award, Leaf, Heart, Users } from 'lucide-react'

// =============================================================================
// SITE CONFIGURATION
// =============================================================================
// This is the ONLY file you need to edit when setting up this template.
// Every section is clearly labeled. Swap text, URLs, and image links here.
// =============================================================================

export const siteConfig = {

  // ── Brand ──────────────────────────────────────────────────────────────────
  name:        'MAISON',
  tagline:     'Premium Lifestyle Store',
  description: 'Discover curated luxury products for the modern home. Premium quality, timeless design.',
  url:         'https://maison.store',
  email:       'hello@maison.store',
  foundedYear: 2020,

  // ── Contact & Notifications ────────────────────────────────────────────────
  // Set these in .env.local — do not hardcode real values here
  notifyEmail: process.env.NOTIFY_EMAIL ?? '',
  fromEmail:   process.env.FROM_EMAIL ?? '',

  // ── SEO ────────────────────────────────────────────────────────────────────
  seo: {
    titleTemplate: '%s | MAISON',
    keywords:      ['luxury', 'premium', 'home', 'lifestyle', 'design', 'furniture'],
    ogImage:       '/og-image.jpg',
    twitterHandle: 'maisonstore',
  },

  // ── Navigation ─────────────────────────────────────────────────────────────
  nav: {
    main: [
      { name: 'Shop',        href: '/shop' },
      { name: 'Collections', href: '/collections' },
      { name: 'About',       href: '/about' },
      { name: 'Journal',     href: '/journal' },
    ],
    footer: {
      shop: {
        title: 'Shop',
        links: [
          { name: 'All Products', href: '/shop' },
          { name: 'New Arrivals', href: '/shop?sort=newest' },
          { name: 'Best Sellers', href: '/shop?sort=best-selling' },
          { name: 'Collections',  href: '/collections' },
        ],
      },
      company: {
        title: 'Company',
        links: [
          { name: 'About Us',       href: '/about' },
          { name: 'Journal',        href: '/journal' },
          { name: 'Sustainability', href: '/sustainability' },
          { name: 'Careers',        href: '/careers' },
        ],
      },
      support: {
        title: 'Support',
        links: [
          { name: 'Contact',  href: '/contact' },
          { name: 'Shipping', href: '/shipping' },
          { name: 'Returns',  href: '/returns' },
          { name: 'FAQ',      href: '/faq' },
        ],
      },
      legal: {
        title: 'Legal',
        links: [
          { name: 'Privacy', href: '/privacy' },
          { name: 'Terms',   href: '/terms' },
        ],
      },
    },
  },

  // ── Social Links ───────────────────────────────────────────────────────────
  social: [
    { name: 'Instagram', href: 'https://instagram.com/maisonstore', handle: '@maisonstore' },
    { name: 'Pinterest', href: 'https://pinterest.com/maisonstore', handle: '@maisonstore' },
    { name: 'Twitter',   href: 'https://twitter.com/maisonstore',   handle: '@maisonstore' },
    { name: 'Facebook',  href: 'https://facebook.com/maisonstore',  handle: 'maisonstore' },
  ],

  // ── Hero Section ───────────────────────────────────────────────────────────
  hero: {
    eyebrow:      'New Collection 2026',
    headline:     'Timeless elegance meets modern design',
    description:  'Discover our curated collection of premium products, designed to elevate your everyday living with sophistication and style.',
    primaryCta:   { text: 'Shop Now',         href: '/shop' },
    secondaryCta: { text: 'View Collections', href: '/collections' },
    // Swap this URL to change the hero background photo
    // Recommended size: 1920x1080px
    image:    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80',
    imageAlt: 'Luxury modern living room with premium furniture',
  },

  // ── Featured Products (homepage) ───────────────────────────────────────────
  featuredProducts: {
    title:    'Featured Products',
    subtitle: 'Handpicked essentials for the discerning buyer',
    linkText: 'View All',
    count:    8,
  },

  // ── Brand Story (homepage) ─────────────────────────────────────────────────
  brandStory: {
    eyebrow:          'Our Story',
    headline:         'Crafted with intention, designed for life',
    decorativeLetter: 'M',
    paragraphs: [
      'At MAISON, we believe that the objects you surround yourself with should bring joy and meaning to your daily rituals. Each piece in our collection is thoughtfully selected for its exceptional craftsmanship and timeless appeal.',
      'We partner with artisans and designers who share our commitment to quality, sustainability, and beauty. From the materials we source to the care we put into every detail, excellence is our standard.',
    ],
    cta: { text: 'Learn More About Us', href: '/about' },
    // Swap this URL to change the brand story photo
    // Recommended size: 800x1000px
    image:    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
    imageAlt: 'Beautifully crafted premium sofa in a curated living space',
  },

  // ── Collections (homepage) ─────────────────────────────────────────────────
  collections: {
    title:    'Shop by Collection',
    subtitle: 'Explore our thoughtfully curated categories',
    linkText: 'All Collections',
    count:    4,
    // Shown when a Shopify collection has no image set
    // Recommended size: 800x600px each
    fallbackImages: [
      { src: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80', alt: 'Living room furniture collection' },
      { src: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80', alt: 'Bedroom essentials collection' },
      { src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',    alt: 'Kitchen and dining collection' },
      { src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80', alt: 'Home accessories and decor collection' },
    ],
  },

  // ── CTA Banner (homepage) ──────────────────────────────────────────────────
  ctaBanner: {
    headline:    'Experience the MAISON difference',
    description: 'Join thousands of customers who have elevated their living spaces with our premium products.',
    cta:         { text: 'Start Shopping', href: '/shop' },
  },

  // ── Features / Benefits ────────────────────────────────────────────────────
  features: [
    { icon: Truck,     title: 'Free Shipping',   description: 'Complimentary shipping on orders over $150' },
    { icon: Shield,    title: 'Secure Payment',  description: 'Your transactions are protected' },
    { icon: RefreshCw, title: 'Easy Returns',    description: '30-day hassle-free return policy' },
    { icon: Sparkles,  title: 'Premium Quality', description: 'Crafted with exceptional materials' },
  ],

  // ── About Page ─────────────────────────────────────────────────────────────
  about: {
    hero: {
      eyebrow:     'Our Story',
      headline:    'Crafting spaces that inspire everyday living',
      description: 'Founded with a simple mission: to bring exceptional design and quality into every home. At MAISON, we believe that the objects you surround yourself with should bring joy, meaning, and beauty to your daily rituals.',
      // Swap this URL to change the about page hero photo
      // Recommended size: 1920x800px
      image:    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&q=80',
      imageAlt: 'Elegant home interior showcasing premium design',
    },
    story: {
      headline:         'A passion for craftsmanship',
      decorativeLetter: 'M',
      paragraphs: [
        'What began as a personal quest to find beautiful, well-made objects has evolved into a curated collection that celebrates the art of thoughtful design. Every piece in our collection tells a story of dedication, skill, and artistic vision.',
        'We travel the world to discover talented artisans and emerging designers who share our values. From traditional workshops in Japan to contemporary studios in Scandinavia, we seek out those who pour their hearts into their craft.',
        'The result is a collection that honors both heritage and innovation, offering pieces that are as functional as they are beautiful.',
      ],
      // Swap this URL to change the about story photo
      // Recommended size: 800x1000px
      image:    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80',
      imageAlt: 'Artisan crafting a premium furniture piece',
    },
    values: {
      title:       'Our Values',
      description: 'These principles guide everything we do, from the products we select to how we serve our community.',
      items: [
        { icon: Award,  title: 'Quality First',   description: 'We source only the finest materials and partner with skilled artisans who share our commitment to excellence.' },
        { icon: Leaf,   title: 'Sustainability',  description: 'Environmental responsibility guides every decision, from materials to packaging to shipping.' },
        { icon: Heart,  title: 'Timeless Design', description: 'We believe in creating pieces that transcend trends and become cherished parts of your home.' },
        { icon: Users,  title: 'Community',       description: 'Building lasting relationships with our customers, artisans, and partners around the world.' },
      ],
    },
    stats: [
      { value: '50k+', label: 'Happy Customers' },
      { value: '15+',  label: 'Countries Served' },
      { value: '200+', label: 'Artisan Partners' },
      { value: '98%',  label: 'Satisfaction Rate' },
    ],
    cta: {
      headline:    'Start your journey with us',
      description: 'Discover our collection of thoughtfully designed products and transform your space into something extraordinary.',
      button:      { text: 'Explore Our Collection', href: '/shop' },
    },
  },

  // ── Shop Page ──────────────────────────────────────────────────────────────
  shop: {
    title:           'Shop All',
    description:     'Explore our complete collection of premium products, carefully curated for quality and design excellence.',
    productsPerPage: 24,
    sortOptions: [
      { value: 'relevance',    label: 'Relevance' },
      { value: 'best-selling', label: 'Best Selling' },
      { value: 'newest',       label: 'Newest' },
      { value: 'price-asc',    label: 'Price: Low to High' },
      { value: 'price-desc',   label: 'Price: High to Low' },
    ],
    priceRanges: [
      { value: '0-50',    label: 'Under $50' },
      { value: '50-100',  label: '$50 - $100' },
      { value: '100-200', label: '$100 - $200' },
      { value: '200-500', label: '$200 - $500' },
      { value: '500-',    label: '$500+' },
    ],
  },

  // ── Collections Page ───────────────────────────────────────────────────────
  collectionsPage: {
    title:       'Collections',
    description: 'Explore our thoughtfully curated collections, each designed to inspire and elevate your lifestyle.',
    ctaText:     'Shop Now',
  },

  // ── Contact Page ───────────────────────────────────────────────────────────
  contact: {
    headline:     'Get in Touch',
    description:  "We'd love to hear from you. Whether you have a question about a product, an order, or anything else — our team is here to help.",
    responseTime: 'We typically respond within 24 hours.',
    subjects: [
      'Product Inquiry',
      'Order Support',
      'Returns & Exchanges',
      'Wholesale Inquiry',
      'Press & Media',
      'Other',
    ],
  },

  // ── Product Page ───────────────────────────────────────────────────────────
  product: {
    relatedTitle:     'You May Also Like',
    breadcrumbShop:   'Shop',
    shippingFeatures: [
      { text: 'Free shipping on orders over $150' },
      { text: '30-day hassle-free returns' },
      { text: '2-year warranty included' },
    ],
    accordion: {
      descriptionTitle: 'Description',
      shippingTitle:    'Shipping & Returns',
      shippingBody:     'Free standard shipping on all orders over $150. Express shipping available at checkout. We offer a 30-day return policy — items must be unused and in original packaging. Return shipping is free for domestic orders.',
      careTitle:        'Care Instructions',
      careBody:         'Please refer to the care label attached to your product. Store in a cool, dry place away from direct sunlight. Clean with appropriate materials for the product type.',
    },
  },

  // ── Cart ───────────────────────────────────────────────────────────────────
  cart: {
    title:                'Your Bag',
    emptyTitle:           'Your bag is empty',
    emptyDescription:     'Discover our curated collection of premium products',
    emptyCtaText:         'Start Shopping',
    subtotalLabel:        'Subtotal',
    taxNote:              'Shipping and taxes calculated at checkout',
    checkoutText:         'Proceed to Checkout',
    continueShoppingText: 'Continue Shopping',
  },

  // ── Search ─────────────────────────────────────────────────────────────────
  search: {
    placeholder: 'Search products...',
  },

  // ── Footer ─────────────────────────────────────────────────────────────────
  footer: {
    newsletter: {
      headline:    'Join Our World',
      description: 'Subscribe to receive exclusive offers, early access to new collections, and curated inspiration.',
      placeholder: 'Enter your email',
    },
    copyright: 'MAISON. All rights reserved.',
  },

  // ── 404 Page ───────────────────────────────────────────────────────────────
  notFound: {
    headline:     'Page not found',
    description:  "The page you're looking for doesn't exist or has been moved. Let's get you back on track.",
    primaryCta:   { text: 'Return Home',  href: '/' },
    secondaryCta: { text: 'Browse Shop', href: '/shop' },
  },

  // ── Fallback images ────────────────────────────────────────────────────────
  // Used when Shopify products or journal posts have no image
  productFallbackImage: { src: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4c4c?w=800&q=80', alt: 'Premium product' },
  journalFallbackImage: { src: 'https://images.unsplash.com/photo-1618221941186-c7a8d7f2adb3?w=800&q=80', alt: 'Thoughtfully designed living space' },

  // ── Demo Products ──────────────────────────────────────────────────────────
  // Shown when no Shopify store is connected (demo mode).
  // Swap images, titles, prices, and descriptions to match your brand.
  // These are ignored automatically once a real Shopify store is connected.
  demoProducts: [
    {
      id:          'mock-1',
      title:       'Linen Sofa — Ivory',
      description: 'A beautifully crafted linen sofa with solid oak legs. Timeless design meets everyday comfort.',
      price:       '1850.00',
      compareAt:   '2200.00',
      handle:      'linen-sofa-ivory',
      productType: 'Furniture',
      image:       'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
      imageAlt:    'Ivory linen sofa',
      options:     [{ name: 'Color', values: ['Ivory', 'Sage', 'Charcoal'] }],
    },
    {
      id:          'mock-2',
      title:       'Marble Side Table',
      description: 'Hand-finished Italian marble top with brushed brass base. A statement piece for any room.',
      price:       '420.00',
      compareAt:   null as string | null,
      handle:      'marble-side-table',
      productType: 'Furniture',
      image:       'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80',
      imageAlt:    'Marble side table with brass base',
      options:     [{ name: 'Finish', values: ['Brass', 'Matte Black'] }],
    },
    {
      id:          'mock-3',
      title:       'Ceramic Table Lamp',
      description: 'Hand-thrown ceramic base with a linen shade. Warm, diffused light for any interior.',
      price:       '195.00',
      compareAt:   null as string | null,
      handle:      'ceramic-table-lamp',
      productType: 'Lighting',
      image:       'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
      imageAlt:    'Ceramic table lamp with linen shade',
      options:     [{ name: 'Color', values: ['Cream', 'Terracotta'] }],
    },
    {
      id:          'mock-4',
      title:       'Wool Throw Blanket',
      description: 'Pure merino wool throw in a classic herringbone pattern. Sourced from sustainable farms.',
      price:       '145.00',
      compareAt:   null as string | null,
      handle:      'wool-throw-blanket',
      productType: 'Textiles',
      image:       'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80',
      imageAlt:    'Merino wool herringbone throw blanket',
      options:     [{ name: 'Color', values: ['Oatmeal', 'Slate', 'Camel'] }],
    },
    {
      id:          'mock-5',
      title:       'Oak Dining Chair',
      description: 'Solid white oak frame with a hand-woven rattan seat. Set of two.',
      price:       '380.00',
      compareAt:   '440.00',
      handle:      'oak-dining-chair',
      productType: 'Furniture',
      image:       'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
      imageAlt:    'Oak dining chair with rattan seat',
      options:     [{ name: 'Finish', values: ['Natural Oak', 'Smoked Oak'] }],
    },
    {
      id:          'mock-6',
      title:       'Linen Duvet Cover',
      description: 'Stone-washed French linen duvet cover. Softens with every wash.',
      price:       '210.00',
      compareAt:   null as string | null,
      handle:      'linen-duvet-cover',
      productType: 'Bedding',
      image:       'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80',
      imageAlt:    'Linen duvet cover in white',
      options:     [
        { name: 'Size',  values: ['Queen', 'King'] },
        { name: 'Color', values: ['White', 'Flax', 'Sage'] },
      ],
    },
    {
      id:          'mock-7',
      title:       'Handmade Ceramic Vase',
      description: 'Each piece is individually thrown on the wheel. No two are exactly alike.',
      price:       '85.00',
      compareAt:   null as string | null,
      handle:      'handmade-ceramic-vase',
      productType: 'Decor',
      image:       'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=800&q=80',
      imageAlt:    'Handmade ceramic vase',
      options:     [{ name: 'Size', values: ['Small', 'Medium', 'Large'] }],
    },
    {
      id:          'mock-8',
      title:       'Walnut Coffee Table',
      description: 'Live-edge walnut slab on a powder-coated steel base. A conversation piece.',
      price:       '950.00',
      compareAt:   '1100.00',
      handle:      'walnut-coffee-table',
      productType: 'Furniture',
      image:       'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
      imageAlt:    'Live edge walnut coffee table',
      options:     [{ name: 'Size', values: ['Small (36")', 'Large (48")'] }],
    },
  ],

  // ── Demo Collections ───────────────────────────────────────────────────────
  // Shown when no Shopify store is connected (demo mode).
  // These are ignored automatically once a real Shopify store is connected.
  demoCollections: [
    {
      id:          'col-1',
      title:       'Living Room',
      handle:      'living-room',
      description: 'Sofas, chairs, tables, and lighting to create your perfect living space.',
      image:       'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
      imageAlt:    'Curated living room collection',
    },
    {
      id:          'col-2',
      title:       'Bedroom',
      handle:      'bedroom',
      description: 'Luxurious bedding, lighting, and furniture for a restful retreat.',
      image:       'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80',
      imageAlt:    'Bedroom collection with linen bedding',
    },
    {
      id:          'col-3',
      title:       'Dining',
      handle:      'dining',
      description: 'Tables, chairs, and tableware for memorable meals.',
      image:       'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
      imageAlt:    'Dining room collection',
    },
    {
      id:          'col-4',
      title:       'Decor & Accessories',
      handle:      'decor',
      description: 'The finishing touches that make a house a home.',
      image:       'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
      imageAlt:    'Home decor and accessories',
    },
  ],
}

// ── Type export ───────────────────────────────────────────────────────────────
export type SiteConfig = typeof siteConfig