import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  SafeAreaView,
  Alert,
  RefreshControl,
} from 'react-native';
import { Search, MapPin, Heart, Star } from 'lucide-react-native';
import { PropertyService } from '../../services/propertyService';
import { FavoriteService } from '../../services/favoriteService';
import { Property } from '../../lib/supabase';


export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [favoriteProperties, setFavoriteProperties] = useState<string[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      
      // Load properties from API/Database
      const propertiesData = await PropertyService.getPropertiesFromDB();
      setProperties(propertiesData);
      
      // Load user favorites
      const favorites = await FavoriteService.getUserFavorites();
      setFavoriteProperties(favorites.map(fav => fav.property_id));
      
    } catch (error) {
      console.error('Error loading initial data:', error);
      Alert.alert('Error', 'Failed to load properties. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadInitialData();
    setRefreshing(false);
  };

  const toggleFavorite = async (propertyId: string) => {
    try {
      if (favoriteProperties.includes(propertyId)) {
        await FavoriteService.removeFromFavorites(propertyId);
        setFavoriteProperties(prev => prev.filter(id => id !== propertyId));
      } else {
        await FavoriteService.addToFavorites(propertyId);
        setFavoriteProperties(prev => [...prev, propertyId]);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      Alert.alert('Error', 'Failed to update favorites. Please try again.');
    }
  };

  const handleBuyProperty = async () => {
    try {
      const saleProperties = await PropertyService.getPropertiesFromDB({ listingType: 'sale' });
      setProperties(saleProperties);
      Alert.alert('Buy Properties', `Found ${saleProperties.length} properties for sale`);
    } catch (error) {
      Alert.alert('Error', 'Failed to load properties for sale');
    }
  };

  const handleSellProperty = () => {
    Alert.alert(
      'Sell Your Property',
      'Contact our agents to list your property',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Contact Agent', onPress: () => Alert.alert('Success', 'Agent will contact you soon!') }
      ]
    );
  };

  const formatPrice = (price: number, listingType: string) => {
    if (listingType === 'rent') {
      return `$${price.toLocaleString()}/month`;
    }
    return `$${price.toLocaleString()}`;
  };

  const PropertyCard = ({ property }: { property: Property }) => (
    <TouchableOpacity style={styles.propertyCard}>
      <Image 
        source={{ uri: property.images[0] || 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800' }} 
        style={styles.propertyImage} 
      />
      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={() => toggleFavorite(property.id)}
      >
        <Heart
          size={20}
          color={favoriteProperties.includes(property.id) ? '#DC2626' : '#FFFFFF'}
          fill={favoriteProperties.includes(property.id) ? '#DC2626' : 'transparent'}
        />
      </TouchableOpacity>
      
      {property.featured && (
        <View style={styles.featuredBadge}>
          <Star size={12} color="#FFFFFF" fill="#FFFFFF" />
          <Text style={styles.featuredText}>Featured</Text>
        </View>
      )}
      
      <View style={styles.propertyDetails}>
        <Text style={styles.propertyTitle}>{property.title}</Text>
        <Text style={styles.propertyPrice}>{formatPrice(property.price, property.listing_type)}</Text>
        
        <View style={styles.locationContainer}>
          <MapPin size={14} color="#6B7280" />
          <Text style={styles.locationText}>{property.city}, {property.state}</Text>
        </View>
        
        <View style={styles.propertySpecs}>
          <Text style={styles.specText}>{property.bedrooms} bed</Text>
          <Text style={styles.specDivider}>•</Text>
          <Text style={styles.specText}>{property.bathrooms} bath</Text>
          <Text style={styles.specDivider}>•</Text>
          <Text style={styles.specText}>{property.square_feet} sq ft</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const featuredProperties = properties.filter(p => p.featured);
  const regularProperties = properties.filter(p => !p.featured);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Welcome to</Text>
            <Text style={styles.companyName}>State Housing Company</Text>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search size={20} color="#6B7280" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search properties..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={[styles.actionButton, styles.buyButton]} onPress={handleBuyProperty}>
            <Text style={styles.actionButtonText}>Buy Property</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.sellButton]} onPress={handleSellProperty}>
            <Text style={styles.actionButtonText}>Sell Property</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading properties...</Text>
          </View>
        ) : (
          <>
        {/* Featured Properties */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Properties</Text>
          <View style={styles.propertiesContainer}>
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </View>
        </View>

        {/* Recent Properties */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Properties</Text>
          <View style={styles.propertiesContainer}>
            {regularProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </View>
        </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  welcomeText: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '400',
  },
  companyName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    margin: 20,
    marginTop: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#1F2937',
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buyButton: {
    backgroundColor: '#2563EB',
  },
  sellButton: {
    backgroundColor: '#059669',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  propertiesContainer: {
    paddingHorizontal: 20,
    gap: 16,
  },
  propertyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  propertyImage: {
    width: '100%',
    height: 200,
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 20,
    padding: 8,
  },
  featuredBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#D97706',
    borderRadius: 16,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  featuredText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  propertyDetails: {
    padding: 16,
  },
  propertyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  propertyPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 8,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 4,
  },
  locationText: {
    fontSize: 14,
    color: '#6B7280',
  },
  propertySpecs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  specText: {
    fontSize: 14,
    color: '#4B5563',
  },
  specDivider: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  loadingText: {
    fontSize: 16,
    color: '#6B7280',
  },
});