import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Search, MapPin, FileSliders as Sliders } from 'lucide-react-native';
import { PropertyService } from '../../services/propertyService';
import { Property } from '../../lib/supabase';

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [propertyType, setPropertyType] = useState<'all' | 'sale' | 'rent'>('all');
  const [priceRange, setPriceRange] = useState<'all' | 'low' | 'mid' | 'high'>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [searchResults, setSearchResults] = useState<Property[]>([]);
  const [searching, setSearching] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      Alert.alert('Search Required', 'Please enter a location to search');
      return;
    }

    try {
      setSearching(true);
      
      // Build filters based on user selection
      const filters: any = {};
      
      if (propertyType !== 'all') {
        filters.listingType = propertyType;
      }
      
      // Convert price range to actual values
      if (priceRange !== 'all') {
        switch (priceRange) {
          case 'low':
            filters.maxPrice = 300000;
            break;
          case 'mid':
            filters.minPrice = 300000;
            filters.maxPrice = 600000;
            break;
          case 'high':
            filters.minPrice = 600000;
            break;
        }
      }

      const results = await PropertyService.searchProperties(searchQuery, filters);
      setSearchResults(results);
      
      Alert.alert('Search Complete', `Found ${results.length} properties matching your criteria`);
    } catch (error) {
      console.error('Search error:', error);
      Alert.alert('Search Error', 'Failed to search properties. Please try again.');
    } finally {
      setSearching(false);
    }
  };

  const handleQuickSearch = async (type: string) => {
    let searchTerm = '';
    let filters: any = {};
    
    switch (type) {
      case 'family':
        searchTerm = 'New York, NY';
        filters = { propertyType: 'house', minBedrooms: 3 };
        break;
      case 'apartment':
        searchTerm = 'New York, NY';
        filters = { propertyType: 'apartment' };
        break;
      case 'condo':
        searchTerm = 'New York, NY';
        filters = { propertyType: 'condo' };
        break;
      case 'luxury':
        searchTerm = 'New York, NY';
        filters = { minPrice: 1000000 };
        break;
    }
    
    setSearchQuery(searchTerm);
    
    try {
      setSearching(true);
      const results = await PropertyService.searchProperties(searchTerm, filters);
      setSearchResults(results);
      Alert.alert('Quick Search', `Found ${results.length} ${type} properties`);
    } catch (error) {
      Alert.alert('Error', 'Failed to perform quick search');
    } finally {
      setSearching(false);
    }
  };
  const FilterButton = ({ 
    title, 
    selected, 
    onPress 
  }: { 
    title: string; 
    selected: boolean; 
    onPress: () => void; 
  }) => (
    <TouchableOpacity
      style={[styles.filterButton, selected && styles.filterButtonActive]}
      onPress={onPress}
    >
      <Text style={[styles.filterButtonText, selected && styles.filterButtonTextActive]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Find Your Dream Home</Text>
          <Text style={styles.subtitle}>Search through thousands of properties</Text>
        </View>

        {/* Search Section */}
        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Search size={20} color="#6B7280" />
            <TextInput
              style={styles.searchInput}
              placeholder="Enter location, property type..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <TouchableOpacity
            style={styles.filterToggle}
            onPress={() => setShowFilters(!showFilters)}
          >
            <Sliders size={20} color="#2563EB" />
          </TouchableOpacity>
        </View>

        {/* Filters */}
        {showFilters && (
          <View style={styles.filtersContainer}>
            <View style={styles.filterGroup}>
              <Text style={styles.filterGroupTitle}>Property Type</Text>
              <View style={styles.filterRow}>
                <FilterButton
                  title="All"
                  selected={propertyType === 'all'}
                  onPress={() => setPropertyType('all')}
                />
                <FilterButton
                  title="For Sale"
                  selected={propertyType === 'sale'}
                  onPress={() => setPropertyType('sale')}
                />
                <FilterButton
                  title="For Rent"
                  selected={propertyType === 'rent'}
                  onPress={() => setPropertyType('rent')}
                />
              </View>
            </View>

            <View style={styles.filterGroup}>
              <Text style={styles.filterGroupTitle}>Price Range</Text>
              <View style={styles.filterRow}>
                <FilterButton
                  title="All"
                  selected={priceRange === 'all'}
                  onPress={() => setPriceRange('all')}
                />
                <FilterButton
                  title="$0-300k"
                  selected={priceRange === 'low'}
                  onPress={() => setPriceRange('low')}
                />
                <FilterButton
                  title="$300k-600k"
                  selected={priceRange === 'mid'}
                  onPress={() => setPriceRange('mid')}
                />
                <FilterButton
                  title="$600k+"
                  selected={priceRange === 'high'}
                  onPress={() => setPriceRange('high')}
                />
              </View>
            </View>
          </View>
        )}

        {/* Quick Search Options */}
        <View style={styles.quickSearchSection}>
          <Text style={styles.sectionTitle}>Quick Search</Text>
          <View style={styles.quickSearchGrid}>
            <TouchableOpacity style={styles.quickSearchCard} onPress={() => handleQuickSearch('family')}>
              <View style={styles.quickSearchIcon}>
                <Text style={styles.quickSearchEmoji}>🏠</Text>
              </View>
              <Text style={styles.quickSearchTitle}>Family Homes</Text>
              <Text style={styles.quickSearchSubtitle}>3-5 Bedrooms</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickSearchCard} onPress={() => handleQuickSearch('apartment')}>
              <View style={styles.quickSearchIcon}>
                <Text style={styles.quickSearchEmoji}>🏢</Text>
              </View>
              <Text style={styles.quickSearchTitle}>Apartments</Text>
              <Text style={styles.quickSearchSubtitle}>1-3 Bedrooms</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickSearchCard} onPress={() => handleQuickSearch('condo')}>
              <View style={styles.quickSearchIcon}>
                <Text style={styles.quickSearchEmoji}>🏘️</Text>
              </View>
              <Text style={styles.quickSearchTitle}>Condos</Text>
              <Text style={styles.quickSearchSubtitle}>Modern Living</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickSearchCard} onPress={() => handleQuickSearch('luxury')}>
              <View style={styles.quickSearchIcon}>
                <Text style={styles.quickSearchEmoji}>🏖️</Text>
              </View>
              <Text style={styles.quickSearchTitle}>Luxury</Text>
              <Text style={styles.quickSearchSubtitle}>Premium Properties</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <View style={styles.resultsSection}>
            <Text style={styles.sectionTitle}>Search Results ({searchResults.length})</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {searchResults.map((property) => (
                <TouchableOpacity key={property.id} style={styles.resultCard}>
                  <Text style={styles.resultTitle}>{property.title}</Text>
                  <Text style={styles.resultPrice}>
                    {property.listing_type === 'rent' 
                      ? `$${property.price.toLocaleString()}/month`
                      : `$${property.price.toLocaleString()}`
                    }
                  </Text>
                  <Text style={styles.resultLocation}>{property.city}, {property.state}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Recent Searches */}
        <View style={styles.recentSection}>
          <Text style={styles.sectionTitle}>Recent Searches</Text>
          <View style={styles.recentList}>
            <TouchableOpacity style={styles.recentItem}>
              <MapPin size={16} color="#6B7280" />
              <Text style={styles.recentText}>Downtown District - 3 bed apartments</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.recentItem}>
              <MapPin size={16} color="#6B7280" />
              <Text style={styles.recentText}>City Center - Houses under $400k</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.recentItem}>
              <MapPin size={16} color="#6B7280" />
              <Text style={styles.recentText}>Residential Area - Family homes</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Button */}
        <View style={styles.searchButtonContainer}>
          <TouchableOpacity 
            style={[styles.searchButton, searching && styles.searchButtonDisabled]} 
            onPress={handleSearch}
            disabled={searching}
          >
            {searching ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Search size={20} color="#FFFFFF" />
            )}
            <Text style={styles.searchButtonText}>
              {searching ? 'Searching...' : 'Search Properties'}
            </Text>
          </TouchableOpacity>
        </View>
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  searchSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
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
  filterToggle: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  filtersContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  filterGroup: {
    marginBottom: 16,
  },
  filterGroupTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  filterButtonActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  filterButtonText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  filterButtonTextActive: {
    color: '#FFFFFF',
  },
  quickSearchSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  quickSearchGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickSearchCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    width: '47%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickSearchIcon: {
    marginBottom: 8,
  },
  quickSearchEmoji: {
    fontSize: 32,
  },
  quickSearchTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  quickSearchSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  recentSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  recentList: {
    gap: 12,
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  recentText: {
    fontSize: 14,
    color: '#4B5563',
    flex: 1,
  },
  searchButtonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  searchButton: {
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  searchButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  searchButtonDisabled: {
    opacity: 0.6,
  },
  resultsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginRight: 12,
    width: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  resultPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 4,
  },
  resultLocation: {
    fontSize: 14,
    color: '#6B7280',
  },
});