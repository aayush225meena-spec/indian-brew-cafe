/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CoffeeCard, CakeCard, MenuCategory, Testimonial, GalleryItem, WhyUsItem } from './types';

export const SIGNATURE_COFFEES: CoffeeCard[] = [
  {
    id: 'classic',
    name: 'Classic Cold Coffee',
    description: 'Double-shot Arabica espresso slow-blended with whole milk, continuous sweet cream, and iced to velvety absolute perfection.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=1287&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=1287&auto=format&fit=crop',
    rating: 4.9,
    tags: ['Best Seller', 'Traditional Blend'],
    splashColor: 'rgba(212, 175, 55, 0.4)',
    badge: 'Legendary'
  },
  {
    id: 'chocolate',
    name: 'Chocolate Cold Coffee',
    description: 'Infused with melted Swiss dark chocolate, pure cocoa cream, shaken with cold espresso, topped with premium chocolate shavings.',
    image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?q=80&w=1287&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?q=80&w=1287&auto=format&fit=crop',
    rating: 4.8,
    tags: ['Rich cacao', 'Signature'],
    splashColor: 'rgba(139, 115, 85, 0.5)',
    badge: 'Indulgent'
  },
  {
    id: 'caramel',
    name: 'Caramel Cold Coffee',
    description: 'Ribbons of house-cooked salty golden caramel swirled beautifully with pressurized cold brew and organic Madagascar vanilla cream.',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1287&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1596078841242-12f73dc69716?q=80&w=1287&auto=format&fit=crop',
    rating: 4.9,
    tags: ['House Caramel', 'Sweet Aroma'],
    splashColor: 'rgba(212, 175, 55, 0.6)',
    badge: 'Popular'
  },
  {
    id: 'oreo',
    name: 'Oreo Cold Coffee',
    description: 'A decadent infusion of espresso, dark-crusted Oreo cookies, sweet thick cream, dusted with cookie crumbs and vanilla bean shavings.',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?q=80&w=1287&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1553787499-6f9133860278?q=80&w=1287&auto=format&fit=crop',
    rating: 4.7,
    tags: ['Kids Favorite', 'Crunchy Texture'],
    splashColor: 'rgba(44, 26, 16, 0.4)',
    badge: 'Crunchy'
  },
  {
    id: 'hazelnut',
    name: 'Hazelnut Cold Coffee',
    description: 'Velvety cold-stretched double-shot espresso combined with roasted organic Italian hazelnut praline syrup and chilled heavy milk.',
    image: 'https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?q=80&w=1287&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1287&auto=format&fit=crop',
    rating: 4.9,
    tags: ['Nutty Accent', 'Smooth Roast'],
    splashColor: 'rgba(166, 140, 109, 0.5)',
    badge: 'Barista Choice'
  },
  {
    id: 'mocha',
    name: 'Mocha Cold Coffee',
    description: 'Rich dark espresso colliding with Belgian dark chocolate ganache, double-strained over ice, topped with soft cloud crema.',
    image: 'https://images.unsplash.com/photo-1534706936160-d5ee67737049?q=80&w=1287&auto=format&fit=crop',
    secondaryImage: '/src/assets/images/mocha_secondary_1780936171055.png',
    rating: 4.8,
    tags: ['Cacao Blend', 'High Roast'],
    splashColor: 'rgba(44, 26, 16, 0.6)',
    badge: 'Luxurious'
  }
];

export const SIGNATURE_CAKES: CakeCard[] = [
  {
    id: 'choc-truffle',
    name: 'Chocolate Truffle Cake',
    description: 'Sponge layers saturated with Kirsch syrup and filled with exquisite layers of silken Belgian chocolate ganache.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1287&auto=format&fit=crop',
    secondaryImage: '/src/assets/images/gourmet_cake_alt_1780936399987.png',
    rating: 4.9,
    tags: ['Ecuadorian Dark Cacao', 'Gilded Crust'],
    highlight: 'Pure Silk'
  },
  {
    id: 'red-velvet',
    name: 'Red Velvet Cake',
    description: 'Crimson-hued delicate buttermilk sponge layers beautifully frosted with rich Madagascar vanilla bean cream cheese.',
    image: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=1287&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1586985289688-ca9249101727?q=80&w=1287&auto=format&fit=crop',
    rating: 4.8,
    tags: ['Traditional Buttermilk', 'Soft Crumb'],
    highlight: 'Most Gifted'
  },
  {
    id: 'black-forest',
    name: 'Black Forest Cake',
    description: 'A luxurious variation of a classic: rich dark sponge, macerated Amarena cherries, and whipped cloud liqueur cream.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13636?q=80&w=1287&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=1287&auto=format&fit=crop',
    rating: 4.7,
    tags: ['Amarena Cherry', 'Classic German Style'],
    highlight: 'Retro Charm'
  },
  {
    id: 'blue-cheesecake',
    name: 'Blueberry Cheesecake',
    description: 'Baked New York style cream cheese on an organic graham cracker crust, blanketed in a rich forest blueberry reduction.',
    image: 'https://images.unsplash.com/photo-1524351199679-46cddf530c04?q=80&w=1287&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=1287&auto=format&fit=crop',
    rating: 4.9,
    tags: ['Slow Baked', 'Wild Blueberries'],
    highlight: 'Symphony of Flavor'
  },
  {
    id: 'pineapple',
    name: 'Pineapple Cake',
    description: 'Light, fluffy sponge layers brushed with fresh golden pineapple compote, complete with whipped coconut-infused dairy cream.',
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=1287&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1287&auto=format&fit=crop',
    rating: 4.8,
    tags: ['Fresh Pineapple Compote', 'Spun Sugar Garland'],
    highlight: 'Classic Heritage'
  },
  {
    id: 'brownie-sundae',
    name: 'Brownie Sundae',
    description: 'A sizzling, extremely dense walnut brownie slab served warm, topped with premium custom hand-churned French vanilla ice cream.',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=1287&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1624353322073-b7af3c57be50?q=80&w=1287&auto=format&fit=crop',
    rating: 4.9,
    tags: ['Warm Sizzler', 'Sauternes Honey Caramel'],
    highlight: 'Ultimate Indulgence'
  }
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'coffee',
    title: 'Hot Coffee Specialties',
    subtitle: 'Selected single-origin plantation Arabica beans curated from the hills of Chikmagalur, roasted in-house.',
    items: [
      { name: 'Espresso', description: 'Intense, complex double shot drawn with thick golden crema.', isPopular: true },
      { name: 'Cappuccino', description: 'Equal thirds of double espresso, sweet steamed milk, and dense microfoam.', isPopular: false },
      { name: 'Latte', description: 'Silky stretched hot milk poured dynamically over our rich signature blend.', isPopular: false },
      { name: 'Americano', description: 'Double shot of house espresso diluted with purified hot water for a crisp aroma.', isPopular: false },
      { name: 'Mocha', description: 'Rich hot chocolate syrup swirled with robust espresso and microfoam.', isNew: true },
      { name: 'Cold Coffee', description: 'Our legendary chilled signature blend whipped in heavy dairy cream.', isPopular: true }
    ]
  },
  {
    id: 'tea',
    title: 'Artisanal Tea selections',
    subtitle: 'Classic whole-leaf loose teas harvested from Darjeeling and Assam premium estates.',
    items: [
      { name: 'Masala Chai', description: 'Freshly ground cardamom, ginger, black pepper, and cinnamon brewed with strong Mamri tea, rich buffalo milk, and organic sugarcane raw jaggery.', isPopular: true },
      { name: 'Green Tea', description: 'Antioxidant-dense steamed green whole tea leaves from organic high lands, offering deep herbal floral accents.', isPopular: false },
      { name: 'Lemon Tea', description: 'Tangy infused Nilgiri black tea garnished with hand-squeezed organic lime, mountain honey, and fresh mint leaves.', isNew: true }
    ]
  },
  {
    id: 'snacks',
    title: 'Cozy Cafe Bites & Platters',
    subtitle: 'Artisanal sourdough and freshly prepped pan-seared local bites.',
    items: [
      { name: 'Veg Sandwich', description: 'Grilled multigrain sourdough sandwich with heirloom tomatoes, crisp English cucumbers, local farm cheddar, and organic green chutney spread.', isPopular: false },
      { name: 'Paneer Sandwich', description: 'Marinated brick paneer tikka, spicy pepper juliennes, mozzarella, and dynamic sweet-and-sour mint dressing inside buttery panini bread.', isPopular: true },
      { name: 'Garlic Bread', description: 'Toasted organic baguette slices drenched in compound butter made of roasted garlic bulbs, sea salt, dry parsley, and bubbly mozzarella.', isPopular: true },
      { name: 'French Fries', description: 'Thick, hand-cut sea salt dusted potatoes, double-fried crispy golden, served alongside a trio of boutique house dipping sauces.', isNew: false }
    ]
  },
  {
    id: 'desserts',
    title: 'Signature Desserts',
    subtitle: 'Beautifully crafted sweet memories freshly baked in our glass kitchen every dawn.',
    items: [
      { name: 'Chocolate Cake', description: 'Layers of premium Belgian chocolate chiffon cake structured with rich ganache chocolate glazing.', isPopular: true },
      { name: 'Cheesecake', description: 'Luxurious baked New York cheesecake over a crisp, buttery organic crumb crust.', isPopular: true },
      { name: 'Brownie', description: 'Fudgy, melt-in-the-mouth cocoa squares, loaded with dark chocolate chunks and dry-roasted Cashews.', isNew: false },
      { name: 'Muffins', description: 'Moist golden crust muffins stuffed with real wild blueberries or molten dark cocoa hearts.', isNew: true }
    ]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop',
    title: 'Warm Main Lounge',
    category: 'Interior',
    colspan: 'md:col-span-2 md:row-span-2'
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?q=80&w=1287&auto=format&fit=crop',
    title: 'Latte Art Close-ups',
    category: 'Coffee Craft',
    colspan: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1287&auto=format&fit=crop',
    title: 'The Symmetrical Tamp',
    category: 'Barista',
    colspan: 'md:col-span-1 md:row-span-2'
  },
  {
    id: 'g4',
    url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1089&auto=format&fit=crop',
    title: 'Vanilla Sponge Sculptures',
    category: 'Cakes',
    colspan: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'g5',
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1170&auto=format&fit=crop',
    title: 'Heartwarming Conversations',
    category: 'Customers',
    colspan: 'md:col-span-2 md:row-span-1'
  },
  {
    id: 'g6',
    url: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1337&auto=format&fit=crop',
    title: 'Perfect Espresso Pour',
    category: 'Coffee Craft',
    colspan: 'md:col-span-1 md:row-span-1'
  }
];

export const WHY_CHOOSE_US: WhyUsItem[] = [
  {
    id: 'beans',
    title: 'Premium Coffee Beans',
    description: 'We source single-origin 100% Arabica beans directly from the highest shade-grown farms of Chikmagalur, roasting them daily to unleash bold profiles.',
    iconName: 'Coffee'
  },
  {
    id: 'cakes',
    title: 'Freshly Baked Cakes',
    description: 'Our in-house master pastry chefs craft every cake and sundae from scratch from first light, using organic flour, fresh fruits, and pure dairy.',
    iconName: 'Cake'
  },
  {
    id: 'ambience',
    title: 'Cozy Ambience',
    description: 'Framed by custom wood detailing, low-temp soft lights, cozy library corners, and comforting acoustic ragas, our cafe is your third space.',
    iconName: 'Sparkles'
  },
  {
    id: 'service',
    title: 'Fast & Hearty Service',
    description: 'Enjoy impeccable, hospitable tableside service. Every drink is pulled with meticulous care and served with a warm welcoming Indian greeting.',
    iconName: 'Zap'
  }
];

export const RECOMMENDATIONS: Testimonial[] = [
  {
    id: 'rev1',
    name: 'Kabir Mukherjee',
    role: 'New Delhi Food Critic',
    review: 'The Indian Brew Cafe is a sensational masterclass. Their Classic Cold Coffee captures the exact nostalgia of Indian home-whipped coffee, yet benefits from modern single-source Arabica. The warm lighting and rich interior feel like a home away from home.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1287&auto=format&fit=crop',
    date: 'May 14, 2026'
  },
  {
    id: 'rev2',
    name: 'Ananya Sharma',
    role: 'Lifestyle Blogger',
    review: 'I spend almost every Sunday afternoon here reading. The Blueberry Cheesecake is beautifully dense and perfectly tart, and pairing it with their Hot Masala Chai brewed in buffalo milk and organic jaggery is absolute bliss. It is incredibly elegant!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1287&auto=format&fit=crop',
    date: 'June 01, 2026'
  },
  {
    id: 'rev3',
    name: 'Vikram Malhotra',
    role: 'Coffee Aficionado',
    review: 'Having visited cafes across Europe and Melbourne, the roasting standards here are world-class. The hazelnut cold coffee gets the nut roast sugar balance exactly right. They treat coffee-making with the precision of high chemistry.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1287&auto=format&fit=crop',
    date: 'April 28, 2026'
  }
];

export const CONTACT_INFO = {
  address: 'Sensation Heights, Ground Floor, Linking Road, Bandra West, Mumbai, India',
  phone: '+91 22 4589 1234',
  email: 'concierge@theindianbrew.cafe',
  hours: [
    { days: 'Monday - Thursday', time: '07:00 AM - 11:00 PM' },
    { days: 'Friday - Saturday', time: '07:00 AM - 12:30 AM' },
    { days: 'Sunday', time: '08:00 AM - 11:30 PM' }
  ],
  coordinates: {
    lat: 19.0596,
    lng: 72.8295
  }
};
