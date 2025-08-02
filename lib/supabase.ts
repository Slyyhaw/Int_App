import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Database types
export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  property_type: 'house' | 'apartment' | 'condo' | 'townhouse';
  listing_type: 'sale' | 'rent';
  bedrooms: number;
  bathrooms: number;
  square_feet: number;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  latitude: number;
  longitude: number;
  images: string[];
  amenities: string[];
  agent_id: string;
  created_at: string;
  updated_at: string;
  featured: boolean;
  status: 'active' | 'pending' | 'sold' | 'rented';
}

export interface User {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  user_type: 'buyer' | 'seller' | 'agent';
  created_at: string;
  updated_at: string;
}

export interface Favorite {
  id: string;
  user_id: string;
  property_id: string;
  created_at: string;
}

export interface Inquiry {
  id: string;
  user_id: string;
  property_id: string;
  message: string;
  contact_method: 'email' | 'phone' | 'both';
  status: 'pending' | 'responded' | 'closed';
  created_at: string;
}