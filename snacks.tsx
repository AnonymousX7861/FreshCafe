import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';

interface SnacksProps {
  onBack: () => void;
}

interface SnackItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'sweet' | 'savory' | 'healthy' | 'chips';
  ingredients: string[];
  allergens: string[];
  isVegan: boolean;
  isGlutenFree: boolean;
  isPopular: boolean;
  calories: number;
  icon: string;
}

export default function Snacks({ onBack }: SnacksProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Comprehensive snacks menu
  const snackItems: SnackItem[] = [
    // CHIPS CATEGORY
    {
      id: 1,
      name: "Classic Potato Chips",
      description: "Crispy golden potato chips with sea salt",
      price: 25.99,
      category: 'chips',
      ingredients: ['Potatoes', 'Vegetable oil', 'Sea salt'],
      allergens: [],
      isVegan: true,
      isGlutenFree: true,
      isPopular: true,
      calories: 150,
      icon: '🥔'
    },
    {
      id: 2,
      name: "BBQ Flavored Chips",
      description: "Smoky BBQ flavored potato chips with herbs and spices",
      price: 28.99,
      category: 'chips',
      ingredients: ['Potatoes', 'BBQ seasoning', 'Vegetable oil', 'Salt'],
      allergens: [],
      isVegan: true,
      isGlutenFree: true,
      isPopular: false,
      calories: 160,
      icon: '🔥'
    },
    {
      id: 3,
      name: "Cheese & Onion Chips",
      description: "Tangy cheese and onion flavored crispy chips",
      price: 28.99,
      category: 'chips',
      ingredients: ['Potatoes', 'Cheese powder', 'Onion powder', 'Vegetable oil'],
      allergens: ['Dairy'],
      isVegan: false,
      isGlutenFree: true,
      isPopular: true,
      calories: 165,
      icon: '🧀'
    },
    {
      id: 4,
      name: "Sweet Chili Chips",
      description: "Spicy and sweet chili flavored potato chips",
      price: 32.99,
      category: 'chips',
      ingredients: ['Potatoes', 'Sweet chili seasoning', 'Vegetable oil', 'Sugar'],
      allergens: [],
      isVegan: true,
      isGlutenFree: true,
      isPopular: false,
      calories: 155,
      icon: '🌶️'
    },

    // CHOCOLATE CATEGORY (SWEET)
    {
      id: 5,
      name: "Dark Chocolate Bar",
      description: "Rich 70% dark chocolate bar with cocoa nibs",
      price: 45.99,
      category: 'sweet',
      ingredients: ['Cocoa beans', 'Cocoa butter', 'Sugar', 'Vanilla'],
      allergens: ['May contain nuts'],
      isVegan: true,
      isGlutenFree: true,
      isPopular: true,
      calories: 220,
      icon: '🍫'
    },
    {
      id: 6,
      name: "Milk Chocolate Cookies",
      description: "Soft-baked cookies with milk chocolate chips",
      price: 35.99,
      category: 'sweet',
      ingredients: ['Flour', 'Milk chocolate', 'Butter', 'Sugar', 'Eggs'],
      allergens: ['Gluten', 'Dairy', 'Eggs'],
      isVegan: false,
      isGlutenFree: false,
      isPopular: true,
      calories: 280,
      icon: '🍪'
    },
    {
      id: 7,
      name: "Chocolate Brownie",
      description: "Fudgy chocolate brownie with chocolate chunks",
      price: 42.99,
      category: 'sweet',
      ingredients: ['Dark chocolate', 'Butter', 'Sugar', 'Flour', 'Eggs'],
      allergens: ['Gluten', 'Dairy', 'Eggs'],
      isVegan: false,
      isGlutenFree: false,
      isPopular: false,
      calories: 320,
      icon: '🧁'
    },
    {
      id: 8,
      name: "Chocolate Covered Almonds",
      description: "Roasted almonds covered in smooth milk chocolate",
      price: 65.99,
      category: 'sweet',
      ingredients: ['Almonds', 'Milk chocolate', 'Sugar'],
      allergens: ['Nuts', 'Dairy'],
      isVegan: false,
      isGlutenFree: true,
      isPopular: true,
      calories: 180,
      icon: '🥜'
    },

    // SAVORY SNACKS
    {
      id: 9,
      name: "Mixed Nuts",
      description: "Premium mix of cashews, almonds, and peanuts",
      price: 75.99,
      category: 'savory',
      ingredients: ['Cashews', 'Almonds', 'Peanuts', 'Sea salt'],
      allergens: ['Nuts'],
      isVegan: true,
      isGlutenFree: true,
      isPopular: false,
      calories: 200,
      icon: '🥜'
    },
    {
      id: 10,
      name: "Cheese Crackers",
      description: "Buttery crackers with aged cheddar cheese",
      price: 38.99,
      category: 'savory',
      ingredients: ['Wheat flour', 'Cheddar cheese', 'Butter', 'Salt'],
      allergens: ['Gluten', 'Dairy'],
      isVegan: false,
      isGlutenFree: false,
      isPopular: true,
      calories: 140,
      icon: '🧀'
    },
    {
      id: 11,
      name: "Beef Jerky",
      description: "Premium dried beef strips with black pepper",
      price: 89.99,
      category: 'savory',
      ingredients: ['Beef', 'Soy sauce', 'Black pepper', 'Garlic'],
      allergens: ['Soy'],
      isVegan: false,
      isGlutenFree: true,
      isPopular: false,
      calories: 80,
      icon: '🥩'
    },
    {
      id: 12,
      name: "Popcorn",
      description: "Freshly popped corn with butter and salt",
      price: 29.99,
      category: 'savory',
      ingredients: ['Corn kernels', 'Butter', 'Salt'],
      allergens: ['Dairy'],
      isVegan: false,
      isGlutenFree: true,
      isPopular: true,
      calories: 110,
      icon: '🍿'
    },

    // HEALTHY SNACKS
    {
      id: 13,
      name: "Trail Mix",
      description: "Energy-packed mix of nuts, seeds, and dried fruit",
      price: 55.99,
      category: 'healthy',
      ingredients: ['Almonds', 'Raisins', 'Sunflower seeds', 'Dried cranberries'],
      allergens: ['Nuts'],
      isVegan: true,
      isGlutenFree: true,
      isPopular: true,
      calories: 170,
      icon: '🌰'
    },
    {
      id: 14,
      name: "Granola Bar",
      description: "Oat and honey granola bar with mixed berries",
      price: 32.99,
      category: 'healthy',
      ingredients: ['Oats', 'Honey', 'Mixed berries', 'Almonds'],
      allergens: ['Nuts'],
      isVegan: false,
      isGlutenFree: false,
      isPopular: false,
      calories: 150,
      icon: '🥣'
    },
    {
      id: 15,
      name: "Apple Slices",
      description: "Fresh crispy apple slices with cinnamon",
      price: 22.99,
      category: 'healthy',
      ingredients: ['Fresh apples', 'Cinnamon'],
      allergens: [],
      isVegan: true,
      isGlutenFree: true,
      isPopular: false,
      calories: 60,
      icon: '🍎'
    },
    {
      id: 16,
      name: "Veggie Chips",
      description: "Baked vegetable chips made from sweet potato and beetroot",
      price: 48.99,
      category: 'healthy',
      ingredients: ['Sweet potato', 'Beetroot', 'Olive oil', 'Sea salt'],
      allergens: [],
      isVegan: true,
      isGlutenFree: true,
      isPopular: true,
      calories: 120,
      icon: '🥕'
    }
  ];

  // Filter items based on selected category
  const filteredItems = selectedCategory === 'all' 
    ? snackItems 
    : snackItems.filter(item => item.category === selectedCategory);

  const handleAddToCart = (item: SnackItem) => {
    console.log(`Added ${item.name} to cart`);
    // Add to cart logic here
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#FF8C00" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Snacks Menu</Text>
      </View>

      {/* Snacks Info Banner */}
      <View style={styles.infoBanner}>
        <Text style={styles.bannerTitle}>🥐 Fresh Snacks & Treats</Text>
        <Text style={styles.bannerSubtitle}>Perfect for any time of the day</Text>
      </View>

      {/* Category Filters */}
      <View style={styles.filterContainer}>
        <Text style={styles.filterLabel}>Categories:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {['all', 'chips', 'sweet', 'savory', 'healthy'].map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.filterButton,
                selectedCategory === category && styles.selectedFilterButton
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.filterButtonText,
                selectedCategory === category && styles.selectedFilterText
              ]}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Snacks List */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {filteredItems.map((item) => (
          <View key={item.id} style={styles.snackCard}>
            
            {/* Popular Badge */}
            {item.isPopular && (
              <View style={styles.popularBadge}>
                <Text style={styles.popularText}>POPULAR</Text>
              </View>
            )}

            {/* Dietary Badges */}
            <View style={styles.badgesContainer}>
              {item.isVegan && (
                <View style={styles.veganBadge}>
                  <Text style={styles.veganText}>🌱 VEGAN</Text>
                </View>
              )}
              {item.isGlutenFree && (
                <View style={styles.glutenFreeBadge}>
                  <Text style={styles.glutenFreeText}>✓ GF</Text>
                </View>
              )}
            </View>

            <View style={styles.snackContent}>
              {/* Header */}
              <View style={styles.snackHeader}>
                <Text style={styles.snackIcon}>{item.icon}</Text>
                <View style={styles.snackTitleContainer}>
                  <Text style={styles.snackTitle}>{item.name}</Text>
                  <Text style={styles.snackCategory}>
                    {item.category.toUpperCase()}
                  </Text>
                </View>
                <View style={styles.priceContainer}>
                  <Text style={styles.snackPrice}>R{item.price.toFixed(2)}</Text>
                </View>
              </View>

              {/* Description */}
              <Text style={styles.snackDescription}>{item.description}</Text>

              {/* Details Row */}
              <View style={styles.detailsRow}>
                <Text style={styles.detailText}>🔥 {item.calories} cal</Text>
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

        {/* No items message */}
        {filteredItems.length === 0 && (
          <View style={styles.noItemsContainer}>
            <Text style={styles.noItemsIcon}>🥐</Text>
            <Text style={styles.noItemsText}>No snacks found</Text>
            <Text style={styles.noItemsSubtext}>Try selecting a different category</Text>
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>🌟 Why Choose Fresh Cafe Snacks?</Text>
          <Text style={styles.footerText}>
            • Wide variety of sweet, savory, and healthy options{'\n'}
            • Clear dietary information for vegan and gluten-free choices{'\n'}
            • Fresh ingredients and premium quality{'\n'}
            • Perfect portion sizes for any craving
          </Text>
        </View>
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
  infoBanner: {
    backgroundColor: '#FFF3E6',
    padding: 15,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#FFE0B3',
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#B8660A',
    marginBottom: 5,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: '#FF8C00',
    textAlign: 'center',
  },
  filterContainer: {
    backgroundColor: 'white',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  filterScroll: {
    flexDirection: 'row',
  },
  filterButton: {
    backgroundColor: '#f8f8f8',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  selectedFilterButton: {
    backgroundColor: '#FF8C00',
    borderColor: '#FF8C00',
  },
  filterButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  selectedFilterText: {
    color: 'white',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 15,
    paddingBottom: 30,
  },
  snackCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
    position: 'relative',
  },
  popularBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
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
  badgesContainer: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    zIndex: 1,
  },
  veganBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    marginRight: 5,
  },
  veganText: {
    color: 'white',
    fontSize: 9,
    fontWeight: 'bold',
  },
  glutenFreeBadge: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  glutenFreeText: {
    color: 'white',
    fontSize: 9,
    fontWeight: 'bold',
  },
  snackContent: {
    padding: 20,
    paddingTop: 35,
  },
  snackHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  snackIcon: {
    fontSize: 30,
    marginRight: 15,
  },
  snackTitleContainer: {
    flex: 1,
  },
  snackTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 3,
  },
  snackCategory: {
    fontSize: 12,
    color: '#FF8C00',
    fontWeight: '600',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  snackPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF8C00',
  },
  snackDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 10,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 10,
  },
  detailText: {
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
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
  noItemsContainer: {
    alignItems: 'center',
    paddingVertical: 50,
  },
  noItemsIcon: {
    fontSize: 50,
    marginBottom: 15,
  },
  noItemsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 5,
  },
  noItemsSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  footer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginTop: 20,
  },
  footerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  footerText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
