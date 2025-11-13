import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { StatusBar } from 'expo-status-bar';

interface SearchProps {
  onBack: () => void;
  initialSearchText?: string;
}

interface SearchResult {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'meals' | 'snacks' | 'drinks' | 'specials';
  subcategory?: string;
  ingredients: string[];
  allergens: string[];
  isVegan?: boolean;
  isGlutenFree?: boolean;
  isCaffeinated?: boolean;
  isPopular?: boolean;
  calories: number;
  icon: string;
}

export default function Search({ onBack, initialSearchText = '' }: SearchProps) {
  const [searchText, setSearchText] = useState(initialSearchText);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(false);

  // All menu items from across the app
  const allMenuItems: SearchResult[] = [
    // MEALS
    { id: 'meal-1', name: 'Classic Pancake Stack', description: 'Fluffy buttermilk pancakes with maple syrup and berries', price: 149.99, category: 'meals', subcategory: 'breakfast', ingredients: ['Buttermilk', 'Flour', 'Eggs', 'Maple syrup', 'Fresh berries'], allergens: ['Gluten', 'Eggs', 'Dairy'], isVegan: false, isGlutenFree: false, isPopular: true, calories: 520, icon: '🥞' },
    { id: 'meal-2', name: 'Fresh Cafe Benedict', description: 'Poached eggs on English muffin with hollandaise sauce', price: 209.99, category: 'meals', subcategory: 'breakfast', ingredients: ['Poached eggs', 'English muffin', 'Canadian bacon'], allergens: ['Gluten', 'Eggs', 'Dairy'], isVegan: false, isGlutenFree: false, isPopular: true, calories: 580, icon: '🍳' },
    { id: 'meal-3', name: 'Avocado Toast Supreme', description: 'Sourdough bread with smashed avocado and feta cheese', price: 134.99, category: 'meals', subcategory: 'breakfast', ingredients: ['Sourdough bread', 'Avocado', 'Feta cheese'], allergens: ['Gluten', 'Dairy'], isVegan: false, isGlutenFree: false, isPopular: true, calories: 380, icon: '🥑' },
    { id: 'meal-4', name: 'Fresh Cafe Club Sandwich', description: 'Triple-decker with turkey, bacon, lettuce, and tomato', price: 194.99, category: 'meals', subcategory: 'lunch', ingredients: ['Turkey breast', 'Bacon', 'Lettuce', 'Tomato'], allergens: ['Gluten'], isVegan: false, isGlutenFree: false, isPopular: true, calories: 540, icon: '🥪' },
    { id: 'meal-5', name: 'Grilled Chicken Caesar Salad', description: 'Crisp romaine lettuce with grilled chicken and parmesan', price: 179.99, category: 'meals', subcategory: 'lunch', ingredients: ['Grilled chicken', 'Romaine lettuce', 'Parmesan cheese'], allergens: ['Gluten', 'Dairy'], isVegan: false, isGlutenFree: false, isPopular: true, calories: 420, icon: '🥗' },
    { id: 'meal-6', name: 'Mediterranean Bowl', description: 'Quinoa bowl with grilled vegetables and hummus', price: 164.99, category: 'meals', subcategory: 'lunch', ingredients: ['Quinoa', 'Grilled vegetables', 'Hummus', 'Feta cheese'], allergens: ['Dairy'], isVegan: false, isGlutenFree: true, isPopular: true, calories: 480, icon: '🍲' },

    // SNACKS
    { id: 'snack-1', name: 'Classic Potato Chips', description: 'Crispy golden potato chips with sea salt', price: 25.99, category: 'snacks', subcategory: 'chips', ingredients: ['Potatoes', 'Vegetable oil', 'Sea salt'], allergens: [], isVegan: true, isGlutenFree: true, isPopular: true, calories: 150, icon: '🥔' },
    { id: 'snack-2', name: 'Dark Chocolate Bar', description: 'Rich 70% dark chocolate bar with cocoa nibs', price: 45.99, category: 'snacks', subcategory: 'sweet', ingredients: ['Cocoa beans', 'Cocoa butter', 'Sugar'], allergens: ['May contain nuts'], isVegan: true, isGlutenFree: true, isPopular: true, calories: 220, icon: '🍫' },
    { id: 'snack-3', name: 'Milk Chocolate Cookies', description: 'Soft-baked cookies with milk chocolate chips', price: 35.99, category: 'snacks', subcategory: 'sweet', ingredients: ['Flour', 'Milk chocolate', 'Butter', 'Sugar'], allergens: ['Gluten', 'Dairy', 'Eggs'], isVegan: false, isGlutenFree: false, isPopular: true, calories: 280, icon: '🍪' },
    { id: 'snack-4', name: 'Mixed Nuts', description: 'Premium mix of cashews, almonds, and peanuts', price: 75.99, category: 'snacks', subcategory: 'savory', ingredients: ['Cashews', 'Almonds', 'Peanuts', 'Sea salt'], allergens: ['Nuts'], isVegan: true, isGlutenFree: true, isPopular: false, calories: 200, icon: '🥜' },
    { id: 'snack-5', name: 'Trail Mix', description: 'Energy-packed mix of nuts, seeds, and dried fruit', price: 55.99, category: 'snacks', subcategory: 'healthy', ingredients: ['Almonds', 'Raisins', 'Sunflower seeds'], allergens: ['Nuts'], isVegan: true, isGlutenFree: true, isPopular: true, calories: 170, icon: '🌰' },

    // DRINKS
    { id: 'drink-1', name: 'Espresso', description: 'Rich and bold single shot of premium espresso', price: 35.99, category: 'drinks', subcategory: 'coffee', ingredients: ['Premium coffee beans', 'Water'], allergens: [], isVegan: true, isCaffeinated: true, isPopular: true, calories: 5, icon: '☕' },
    { id: 'drink-2', name: 'Cappuccino', description: 'Espresso with steamed milk and rich foam', price: 52.99, category: 'drinks', subcategory: 'coffee', ingredients: ['Espresso', 'Steamed milk'], allergens: ['Dairy'], isVegan: false, isCaffeinated: true, isPopular: true, calories: 120, icon: '☕' },
    { id: 'drink-3', name: 'Fresh Orange Juice', description: 'Freshly squeezed orange juice packed with vitamin C', price: 45.99, category: 'drinks', subcategory: 'juice', ingredients: ['Fresh oranges'], allergens: [], isVegan: true, isCaffeinated: false, isPopular: true, calories: 110, icon: '🍊' },
    { id: 'drink-4', name: 'Green Tea', description: 'Antioxidant-rich green tea with delicate flavor', price: 35.99, category: 'drinks', subcategory: 'tea', ingredients: ['Green tea leaves', 'Hot water'], allergens: [], isVegan: true, isCaffeinated: true, isPopular: false, calories: 2, icon: '🍵' },
    { id: 'drink-5', name: 'Berry Smoothie', description: 'Blended mixed berries with yogurt and honey', price: 58.99, category: 'drinks', subcategory: 'juice', ingredients: ['Mixed berries', 'Yogurt', 'Honey'], allergens: ['Dairy'], isVegan: false, isCaffeinated: false, isPopular: true, calories: 180, icon: '🫐' },

    // SPECIALS
    { id: 'special-1', name: 'Monday Morning Boost', description: 'Large coffee + fresh croissant combo', price: 104.85, category: 'specials', subcategory: 'combo', ingredients: ['Coffee', 'Croissant'], allergens: ['Gluten', 'Dairy'], isVegan: false, isPopular: true, calories: 300, icon: '☕' },
    { id: 'special-2', name: 'Fresh Brew Special', description: 'Premium Colombian coffee with extra shot', price: 59.85, category: 'specials', subcategory: 'coffee', ingredients: ['Colombian coffee', 'Extra shot'], allergens: [], isVegan: true, isCaffeinated: true, isPopular: false, calories: 10, icon: '☕' },
    { id: 'special-3', name: 'Gourmet Sandwich Deal', description: 'Turkey avocado sandwich + chips + drink combo', price: 149.85, category: 'specials', subcategory: 'combo', ingredients: ['Turkey', 'Avocado', 'Chips', 'Drink'], allergens: ['Gluten'], isVegan: false, isPopular: false, calories: 650, icon: '🥪' },
  ];

  // Search function
  const performSearch = (query: string, filter: string = 'all') => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);
    
    // Simulate search delay
    setTimeout(() => {
      const lowercaseQuery = query.toLowerCase();
      
      let filteredItems = allMenuItems;
      
      // Apply category filter
      if (filter !== 'all') {
        filteredItems = allMenuItems.filter(item => item.category === filter);
      }
      
      // Search in name, description, ingredients, and subcategory
      const results = filteredItems.filter(item => {
        const searchableText = [
          item.name,
          item.description,
          ...item.ingredients,
          item.subcategory || '',
          item.category
        ].join(' ').toLowerCase();
        
        return searchableText.includes(lowercaseQuery);
      });
      
      // Sort by relevance (name matches first, then description, then ingredients)
      results.sort((a, b) => {
        const aNameMatch = a.name.toLowerCase().includes(lowercaseQuery);
        const bNameMatch = b.name.toLowerCase().includes(lowercaseQuery);
        
        if (aNameMatch && !bNameMatch) return -1;
        if (!aNameMatch && bNameMatch) return 1;
        
        return 0;
      });
      
      setSearchResults(results);
      setIsLoading(false);
    }, 300);
  };

  // Effect to perform search when text or filter changes
  useEffect(() => {
    performSearch(searchText, selectedFilter);
  }, [searchText, selectedFilter]);

  const handleAddToCart = (item: SearchResult) => {
    console.log(`Added ${item.name} to cart`);
    // Add to cart logic here
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'meals': return '#4CAF50';
      case 'snacks': return '#FF9800';
      case 'drinks': return '#2196F3';
      case 'specials': return '#FF6B6B';
      default: return '#666';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#FF8C00" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search Menu</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search for food, drinks, or ingredients..."
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={setSearchText}
            autoFocus={true}
          />
          {searchText.length > 0 && (
            <TouchableOpacity 
              style={styles.clearButton} 
              onPress={() => setSearchText('')}
            >
              <Text style={styles.clearButtonText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {['all', 'meals', 'snacks', 'drinks', 'specials'].map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterTab,
                selectedFilter === filter && styles.selectedFilterTab
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text style={[
                styles.filterTabText,
                selectedFilter === filter && styles.selectedFilterTabText
              ]}>
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Search Results */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        
        {/* Search Status */}
        <View style={styles.searchStatus}>
          {searchText.length === 0 ? (
            <Text style={styles.statusText}>Start typing to search our menu...</Text>
          ) : isLoading ? (
            <Text style={styles.statusText}>Searching...</Text>
          ) : (
            <Text style={styles.statusText}>
              Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for "{searchText}"
            </Text>
          )}
        </View>

        {/* Results */}
        {searchResults.map((item) => (
          <View key={item.id} style={styles.resultCard}>
            
            {/* Category Badge */}
            <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(item.category) }]}>
              <Text style={styles.categoryBadgeText}>{item.category.toUpperCase()}</Text>
            </View>

            {/* Popular Badge */}
            {item.isPopular && (
              <View style={styles.popularBadge}>
                <Text style={styles.popularText}>POPULAR</Text>
              </View>
            )}

            <View style={styles.resultContent}>
              {/* Header */}
              <View style={styles.resultHeader}>
                <Text style={styles.resultIcon}>{item.icon}</Text>
                <View style={styles.resultTitleContainer}>
                  <Text style={styles.resultTitle}>{item.name}</Text>
                  <Text style={styles.resultSubcategory}>
                    {item.subcategory?.toUpperCase()}
                  </Text>
                </View>
                <View style={styles.priceContainer}>
                  <Text style={styles.resultPrice}>R{item.price.toFixed(2)}</Text>
                </View>
              </View>

              {/* Description */}
              <Text style={styles.resultDescription}>{item.description}</Text>

              {/* Details */}
              <View style={styles.detailsRow}>
                <Text style={styles.detailText}>🔥 {item.calories} cal</Text>
                {item.isCaffeinated && <Text style={styles.detailText}>☕ Caffeine</Text>}
                {item.isVegan && <Text style={styles.detailText}>🌱 Vegan</Text>}
                {item.isGlutenFree && <Text style={styles.detailText}>✓ Gluten-Free</Text>}
              </View>

              {/* Ingredients */}
              <View style={styles.ingredientsContainer}>
                <Text style={styles.ingredientsLabel}>Ingredients:</Text>
                <Text style={styles.ingredientsText}>{item.ingredients.join(', ')}</Text>
              </View>

              {/* Allergens */}
              {item.allergens.length > 0 && (
                <View style={styles.allergensContainer}>
                  <Text style={styles.allergensLabel}>⚠️ Contains:</Text>
                  <Text style={styles.allergensText}>{item.allergens.join(', ')}</Text>
                </View>
              )}

              {/* Add to Cart Button */}
              <TouchableOpacity 
                style={styles.addToCartButton}
                onPress={() => handleAddToCart(item)}
              >
                <Text style={styles.addToCartText}>Add to Cart - R{item.price.toFixed(2)}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* No Results */}
        {searchText.length > 0 && !isLoading && searchResults.length === 0 && (
          <View style={styles.noResultsContainer}>
            <Text style={styles.noResultsIcon}>🔍</Text>
            <Text style={styles.noResultsTitle}>No results found</Text>
            <Text style={styles.noResultsText}>
              We couldn't find anything matching "{searchText}".{'\n'}
              Try searching for:
            </Text>
            <View style={styles.suggestionContainer}>
              <Text style={styles.suggestionText}>• Food names (e.g., "pancakes", "sandwich")</Text>
              <Text style={styles.suggestionText}>• Ingredients (e.g., "chicken", "avocado")</Text>
              <Text style={styles.suggestionText}>• Categories (e.g., "breakfast", "coffee")</Text>
              <Text style={styles.suggestionText}>• Dietary preferences (e.g., "vegan", "gluten-free")</Text>
            </View>
          </View>
        )}

        {/* Popular Searches */}
        {searchText.length === 0 && (
          <View style={styles.popularSearches}>
            <Text style={styles.popularTitle}>Popular Searches</Text>
            <View style={styles.popularTagsContainer}>
              {['Coffee', 'Sandwich', 'Breakfast', 'Vegan', 'Chocolate', 'Salad'].map((tag) => (
                <TouchableOpacity
                  key={tag}
                  style={styles.popularTag}
                  onPress={() => setSearchText(tag)}
                >
                  <Text style={styles.popularTagText}>{tag}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  header: {
    backgroundColor: '#FF8C00',
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  backButton: {
    marginRight: 15,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
    marginRight: 60,
  },
  searchContainer: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
    color: '#666',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  clearButton: {
    padding: 5,
  },
  clearButtonText: {
    fontSize: 16,
    color: '#666',
  },
  filterContainer: {
    backgroundColor: 'white',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  filterScroll: {
    paddingHorizontal: 20,
  },
  filterTab: {
    backgroundColor: '#f8f8f8',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  selectedFilterTab: {
    backgroundColor: '#FF8C00',
    borderColor: '#FF8C00',
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  selectedFilterTabText: {
    color: 'white',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  searchStatus: {
    marginBottom: 20,
  },
  statusText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  resultCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
    position: 'relative',
  },
  categoryBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 1,
  },
  categoryBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  popularBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 1,
  },
  popularText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  resultContent: {
    padding: 20,
    paddingTop: 35,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  resultIcon: {
    fontSize: 30,
    marginRight: 15,
  },
  resultTitleContainer: {
    flex: 1,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 3,
  },
  resultSubcategory: {
    fontSize: 12,
    color: '#FF8C00',
    fontWeight: '600',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  resultPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF8C00',
  },
  resultDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 10,
  },
  detailsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
    gap: 10,
  },
  detailText: {
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  ingredientsContainer: {
    marginBottom: 8,
  },
  ingredientsLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginBottom: 3,
  },
  ingredientsText: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
  },
  allergensContainer: {
    backgroundColor: '#FFF3E6',
    padding: 8,
    borderRadius: 8,
    marginBottom: 15,
  },
  allergensLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D32F2F',
    marginBottom: 3,
  },
  allergensText: {
    fontSize: 12,
    color: '#D32F2F',
    lineHeight: 16,
  },
  addToCartButton: {
    backgroundColor: '#FF8C00',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  addToCartText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  noResultsContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noResultsIcon: {
    fontSize: 60,
    marginBottom: 20,
  },
  noResultsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  noResultsText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 24,
  },
  suggestionContainer: {
    alignSelf: 'stretch',
  },
  suggestionText: {
    fontSize: 14,
    color: '#888',
    marginBottom: 8,
    paddingLeft: 10,
  },
  popularSearches: {
    marginTop: 20,
  },
  popularTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  popularTagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  popularTag: {
    backgroundColor: '#FF8C00',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  popularTagText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});
