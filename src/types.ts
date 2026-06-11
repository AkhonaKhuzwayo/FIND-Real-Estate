export interface Listing {
  id: string;
  title: string;
  price: number;
  location: string;
  city: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  type: 'buy' | 'rent';
  description: string;
  category: string;
  features: string[];
  coordinates: { lat: number; lng: number };
  yearBuilt: number;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  region: string;
  image: string;
  bio: string;
  phone: string;
  email: string;
  rating: number;
  specialty: string[];
  experienceYears: number;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}
