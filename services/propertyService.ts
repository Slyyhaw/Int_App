import { supabase, Property } from '../lib/supabase';
import axios from 'axios';

const REALTOR_API_BASE = 'https://realtor.p.rapidapi.com';
const RENTALS_API_BASE = 'https://rentals.com/api';

// Real API integration for property listings
export class PropertyService {
  // Fetch properties from real estate APIs
  static async fetchPropertiesFromAPI(params: {
    location?: string;
    minPrice?: number;
    maxPrice?: number;
    propertyType?: string;
    listingType?: 'sale' | 'rent';
    limit?: number;
  }) {
    try {
      const { location = 'New York, NY', minPrice, maxPrice, propertyType, listingType = 'sale', limit = 20 } = params;
      
      // Using RapidAPI Realtor.com API
      const response = await axios.get(`${REALTOR_API_BASE}/properties/v2/list-for-${listingType}`, {
        headers: {
          'X-RapidAPI-Key': process.env.EXPO_PUBLIC_REALTOR_API_KEY,
          'X-RapidAPI-Host': 'realtor.p.rapidapi.com'
        },
        params: {
          city: location,
          limit,
          offset: 0,
          price_min: minPrice,
          price_max: maxPrice,
          type: propertyType,
          sort: 'relevance'
        }
      });

      return this.transformAPIResponse(response.data);
    } catch (error) {
      console.error('Error fetching properties from API:', error);
      // Fallback to local data if API fails
      return this.getMockProperties();
    }
  }

  // Transform API response to our Property interface
  static transformAPIResponse(apiData: any): Property[] {
    if (!apiData.properties) return [];
    
    return apiData.properties.map((prop: any) => ({
      id: prop.property_id || Math.random().toString(),
      title: prop.description?.name || 'Property',
      description: prop.description?.text || '',
      price: prop.price || 0,
      property_type: this.mapPropertyType(prop.prop_type),
      listing_type: prop.list_price ? 'sale' : 'rent',
      bedrooms: prop.beds || 0,
      bathrooms: prop.baths || 0,
      square_feet: prop.building_size?.size || 0,
      address: prop.address?.line || '',
      city: prop.address?.city || '',
      state: prop.address?.state_code || '',
      zip_code: prop.address?.postal_code || '',
      latitude: prop.address?.lat || 0,
      longitude: prop.address?.lon || 0,
      images: prop.photos?.map((photo: any) => photo.href) || [],
      amenities: prop.features || [],
      agent_id: prop.agents?.[0]?.id || '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      featured: prop.flags?.is_featured || false,
      status: 'active'
    }));
  }

  static mapPropertyType(apiType: string): 'house' | 'apartment' | 'condo' | 'townhouse' {
    const typeMap: { [key: string]: 'house' | 'apartment' | 'condo' | 'townhouse' } = {
      'single_family': 'house',
      'multi_family': 'house',
      'apartment': 'apartment',
      'condo': 'condo',
      'townhouse': 'townhouse',
      'townhome': 'townhouse'
    };
    return typeMap[apiType] || 'house';
  }

  // Save properties to Supabase
  static async savePropertiesToDB(properties: Property[]) {
    try {
      const { data, error } = await supabase
        .from('properties')
        .upsert(properties, { onConflict: 'id' });
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error saving properties to DB:', error);
      throw error;
    }
  }

  // Get properties from Supabase
  static async getPropertiesFromDB(filters: {
    listingType?: 'sale' | 'rent';
    minPrice?: number;
    maxPrice?: number;
    propertyType?: string;
    city?: string;
    featured?: boolean;
  } = {}) {
    try {
      let query = supabase.from('properties').select('*');
      
      if (filters.listingType) {
        query = query.eq('listing_type', filters.listingType);
      }
      if (filters.minPrice) {
        query = query.gte('price', filters.minPrice);
      }
      if (filters.maxPrice) {
        query = query.lte('price', filters.maxPrice);
      }
      if (filters.propertyType) {
        query = query.eq('property_type', filters.propertyType);
      }
      if (filters.city) {
        query = query.ilike('city', `%${filters.city}%`);
      }
      if (filters.featured !== undefined) {
        query = query.eq('featured', filters.featured);
      }

      const { data, error } = await query.eq('status', 'active').order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching properties from DB:', error);
      return this.getMockProperties();
    }
  }

  // Search properties with location
  static async searchProperties(searchQuery: string, filters: any = {}) {
    try {
      // First try to get coordinates for the search location
      const coordinates = await this.geocodeLocation(searchQuery);
      
      // Fetch properties from API with location
      const apiProperties = await this.fetchPropertiesFromAPI({
        location: searchQuery,
        ...filters
      });

      // Save to database for caching
      if (apiProperties.length > 0) {
        await this.savePropertiesToDB(apiProperties);
      }

      return apiProperties;
    } catch (error) {
      console.error('Error searching properties:', error);
      // Fallback to database search
      return this.getPropertiesFromDB(filters);
    }
  }

  // Geocode location to get coordinates
  static async geocodeLocation(location: string) {
    try {
      const response = await axios.get('https://maps.googleapis.com/maps/api/geocode/json', {
        params: {
          address: location,
          key: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY
        }
      });

      if (response.data.results.length > 0) {
        const { lat, lng } = response.data.results[0].geometry.location;
        return { latitude: lat, longitude: lng };
      }
      return null;
    } catch (error) {
      console.error('Error geocoding location:', error);
      return null;
    }
  }

  // Mock properties for fallback
  static getMockProperties(): Property[] {
    return [
      {
        id: '1',
        title: 'Modern Family Home',
        description: 'Beautiful 4-bedroom family home with modern amenities',
        price: 450000,
        property_type: 'house',
        listing_type: 'sale',
        bedrooms: 4,
        bathrooms: 3,
        square_feet: 2400,
        address: '123 Main Street',
        city: 'Downtown',
        state: 'NY',
        zip_code: '10001',
        latitude: 40.7128,
        longitude: -74.0060,
        images: ['https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800'],
        amenities: ['Garage', 'Garden', 'Modern Kitchen'],
        agent_id: 'agent1',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        featured: true,
        status: 'active'
      },
      {
        id: '2',
        title: 'Luxury Apartment',
        description: 'High-end apartment in the city center',
        price: 2800,
        property_type: 'apartment',
        listing_type: 'rent',
        bedrooms: 2,
        bathrooms: 2,
        square_feet: 1200,
        address: '456 Park Avenue',
        city: 'City Center',
        state: 'NY',
        zip_code: '10002',
        latitude: 40.7589,
        longitude: -73.9851,
        images: ['https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=800'],
        amenities: ['Gym', 'Pool', 'Concierge'],
        agent_id: 'agent2',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        featured: true,
        status: 'active'
      }
    ];
  }
}