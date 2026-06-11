import { Listing, Agent, BlogPost } from '../types';

export const listings: Listing[] = [
  {
    id: '1',
    title: 'The Terraces at Rittenhouse',
    price: 3450000,
    location: '1810 Delancey Place, Philadelphia, PA',
    city: 'Philadelphia',
    beds: 4,
    baths: 4.5,
    sqft: 4850,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800',
    type: 'buy',
    description: 'A masterpiece of contemporary luxury design. Features a multi-tiered rooftop garden terrace, full-height windows, custom marble fireplaces, and high-tech smart climate zoning. Located in the highly coveted Rittenhouse Square neighborhood.',
    category: 'Penthouse',
    features: ['Rooftop Terrace', 'Private Elevator', 'Wine Cellar', 'Smart Home System', 'Sub-Zero Appliances'],
    coordinates: { lat: 39.9493, lng: -75.1705 },
    yearBuilt: 2021
  },
  {
    id: '2',
    title: 'Minimalist House FIND-01',
    price: 5200000,
    location: '88 Ocean Boulevard, Miami Beach, FL',
    city: 'Miami',
    beds: 5,
    baths: 6,
    sqft: 6200,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800',
    type: 'buy',
    description: 'A stunning architectural statement matching our main signature layout. Sleek raw concrete structures paired with premium warm timber overhangs, floating pools, and floor-to-ceiling glass systems that seamlessly integrate indoor and outdoor living.',
    category: 'Villas',
    features: ['Infinity Pool', 'Private Dock', 'La Cornue Range', 'Solar Power Grid', '120-bottle Wine Wall'],
    coordinates: { lat: 25.7906, lng: -80.1300 },
    yearBuilt: 2023
  },
  {
    id: '3',
    title: 'The Brutalist Pavilion',
    price: 1850000,
    location: '412 West Hortter Street, Mount Airy, PA',
    city: 'Philadelphia',
    beds: 3,
    baths: 3,
    sqft: 3400,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800',
    type: 'buy',
    description: 'A striking mid-century brutalist style pavilion set on a heavily wooded 1.5-acre lot. Enjoy a sense of serene isolated suspension in nature with cantilevered terraces, massive board-formed concrete walls, and skylights running the entire length of the main corridor.',
    category: 'Mid-Century',
    features: ['Acreage', 'Heated Concrete Floors', 'Skylights', 'Wrap-around Deck', 'Architectural Original'],
    coordinates: { lat: 40.0412, lng: -75.1912 },
    yearBuilt: 1968
  },
  {
    id: '4',
    title: 'The Northern Liberties Ironwork Loft',
    price: 850000,
    location: '920 N 2nd St #402, Philadelphia, PA',
    city: 'Philadelphia',
    beds: 2,
    baths: 2,
    sqft: 1950,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800',
    type: 'buy',
    description: 'An expansive industrial converted warehouse loft. Gorgeous exposed heavy timber columns, industrial ironwork windows, 14-foot brick barrel ceilings, and custom-crafted welded details. Includes a designated secure basement garage.',
    category: 'Lofts',
    features: ['Exposed Brick', 'Original Timber Vaults', 'Basement Parking', 'Custom Iron Stairs', 'Gourmet Kitchen'],
    coordinates: { lat: 39.9657, lng: -75.1408 },
    yearBuilt: 1910
  },
  {
    id: '5',
    title: 'Sleek Sky Residence',
    price: 18000,
    location: '120 West 57th Street #54B, New York, NY',
    city: 'New York',
    beds: 3,
    baths: 3.5,
    sqft: 2800,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800',
    type: 'rent',
    description: 'Breathtaking 54th-floor skies over Central Park. Features custom walnut cabinetry, motorized Lutron shades, Calacatta marble counters, and fully integrated custom acoustics. Available fully furnished with premium curation.',
    category: 'High-Rise',
    features: ['Central Park Views', '24/7 White-glove Doorman', 'Private Concierge', 'Spa/Gym Access', 'Automatic Shades'],
    coordinates: { lat: 40.7644, lng: -73.9791 },
    yearBuilt: 2018
  },
  {
    id: '6',
    title: 'The Society Hill Carriage House',
    price: 12500,
    location: '314 Cypress Street, Philadelphia, PA',
    city: 'Philadelphia',
    beds: 3,
    baths: 2.5,
    sqft: 2600,
    image: 'https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?q=80&w=800',
    type: 'rent',
    description: 'Elegant colonial history meets gorgeous architectural modernization. Features high-elevation vaulted skylights, a brick central courtyard, dual primary bedrooms, and custom Scandinavian pine joinery. Peaceful security on a cobblestone walk.',
    category: 'Historic',
    features: ['Historic Carriage", "Central Courtyard", "Skylighted Parlor", "Cobblestone Street", "Custom Joinery'],
    coordinates: { lat: 39.9431, lng: -75.1481 },
    yearBuilt: 1795
  }
];

export const agents: Agent[] = [
  {
    id: 'a1',
    name: 'Eleanor Sterling',
    role: 'Principal Agent & Designer',
    region: 'Philadelphia & Main Line',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400',
    bio: 'With over 14 years of design and architectural real estate experience, Eleanor guides high-profile clients to properties matching their specific aesthetic ambitions with incredible analytical detail.',
    phone: '+1 (215) 555-0142',
    email: 'eleanor@find-realestate.dev',
    rating: 4.9,
    specialty: ['Penthouses', 'Historical Conversions', 'Investment Structuring'],
    experienceYears: 14
  },
  {
    id: 'a2',
    name: 'Marcus Vance',
    role: 'Managing Partner - Florida Office',
    region: 'Miami Beach & Keys',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400',
    bio: 'Marcus specializes in futuristic coastal design houses, brutalist waterfront villas, and elite high-end listings. Expert advisor in tropical green materials and structural durability.',
    phone: '+1 (305) 555-0198',
    email: 'marcus@find-realestate.dev',
    rating: 5.0,
    specialty: ['Waterfront Villas', 'New Construction', 'Eco-Luxury Grid'],
    experienceYears: 10
  },
  {
    id: 'a3',
    name: 'Sienna Brooks',
    role: 'Senior Consultant',
    region: 'New York & Urban Markets',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400',
    bio: 'Sienna is recognized as a leader in urban asset acquisitions, sky-residences, and building management services. Known for her analytical rigor and unparalleled market projections.',
    phone: '+1 (212) 555-3341',
    email: 'sienna@find-realestate.dev',
    rating: 4.8,
    specialty: ['Sky Condominiums', 'Portfolio Diversification', 'Contract Negotiation'],
    experienceYears: 8
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 'b1',
    title: 'Philly Real Estate: A Winter Chill or a Spring Opportunity?',
    category: 'Market Intelligence',
    date: 'June 4, 2026',
    readTime: '6 min read',
    excerpt: 'Analyzing structural patterns in seasonal transaction volume, interest pacing, and the rise of boutique custom rebuilds inside Philadelphias historical cores.',
    image: 'https://images.unsplash.com/photo-1513829096999-4978602294fc?q=80&w=800'
  },
  {
    id: 'b2',
    title: 'What is "Bill Buyer" Interest Rate? Navigating Mortgage Volatility',
    category: 'Advisory Financial',
    date: 'May 28, 2026',
    readTime: '8 min read',
    excerpt: 'An deep-dive breakdown of specialized corporate portfolio rates, leveraged acquisitions, and how to locked secure private bank underwriting.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800'
  },
  {
    id: 'b3',
    title: 'The Brutalist Revival: Why Raw Slabs of Concrete Are Coveted',
    category: 'Architecture',
    date: 'May 15, 2026',
    readTime: '5 min read',
    excerpt: 'Concrete, texture, and light form. Inside the growing aesthetic movement of architectural purism across domestic residences.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800'
  }
];
