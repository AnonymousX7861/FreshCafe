import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';

interface DrinksProps {
  onBack: () => void;
}

interface DrinkItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'coffee' | 'tea' | 'cold' | 'juice' | 'specialty';
  size: 'Small' | 'Medium' | 'Large';
  ingredients: string[];
  allergens: string[];
  isVegan: boolean;
  isCaffeinated: boolean;
  isPopular: boolean;
  temperature: 'Hot' | 'Cold' | 'Both';
  calories: number;
  icon: string;
}

export default function Drinks({ onBack }: DrinksProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Comprehensive drinks menu
  const drinkItems: DrinkItem[] = [
    // COFFEE CATEGORY
    {
      id: 1,
      name: "Espresso",
      description: "Rich and bold single shot of premium espresso",
      price: 35.99,
      category: 'coffee',
      size: 'Small',
      ingredients: ['Premium coffee beans', 'Water'],
      allergens: [],
      isVegan: true,
      isCaffeinated: true,
      isPopular: true,
      temperature: 'Hot',
      calories: 5,
      icon: '☕'
    },
    {
      id: 2,
      name: "Cappuccino",
      description: "Espresso with steamed milk and rich foam",
      price: 52.99,
      category: 'coffee',
      size: 'Medium',
      ingredients: ['Espresso', 'Steamed milk', 'Milk foam'],
      allergens: ['Dairy'],
      isVegan: false,
      isCaffeinated: true,
      isPopular: true,
      temperature: 'Hot',
      calories: 120,
      icon: '☕'
    },
    {
      id: 3,
      name: "Americano",
      description: "Espresso shots with hot water for a smooth taste",
      price: 42.99,
      category: 'coffee',
      size: 'Large',
      ingredients: ['Espresso', 'Hot water'],
      allergens: [],
      isVegan: true,
      isCaffeinated: true,
      isPopular: false,
      temperature: 'Hot',
      calories: 10,
      icon: '☕'
    },
    {
      id: 4,
      name: "Iced Coffee",
      description: "Chilled coffee served over ice with your choice of milk",
      price: 48.99,
      category: 'coffee',
      size: 'Large',
      ingredients: ['Cold brew coffee', 'Ice', 'Milk'],
      allergens: ['Dairy'],
      isVegan: false,
      isCaffeinated: true,
      isPopular: true,
      temperature: 'Cold',
      calories: 80,
      icon: '🧊'
    },

    // TEA CATEGORY
    {
      id: 5,
      name: "English Breakfast Tea",
      description: "Classic black tea blend perfect for any time of day",
      price: 32.99,
      category: 'tea',
      size: 'Medium',
      ingredients: ['Black tea leaves', 'Hot water'],
      allergens: [],
      isVegan: true,
      isCaffeinated: true,
      isPopular: true,
      temperature: 'Hot',
      calories: 2,
      icon: '🍵'
    },
    {
      id: 6,
      name: "Green Tea",
      description: "Antioxidant-rich green tea with a delicate flavor",
      price: 35.99,
      category: 'tea',
      size: 'Medium',
      ingredients: ['Green tea leaves', 'Hot water'],
      allergens: [],
      isVegan: true,
      isCaffeinated: true,
      isPopular: false,
      temperature: 'Hot',
      calories: 2,
      icon: '🍵'
    },
    {
      id: 7,
      name: "Chamomile Tea",
      description: "Soothing herbal tea perfect for relaxation",
      price: 38.99,
      category: 'tea',
      size: 'Medium',
      ingredients: ['Chamomile flowers', 'Hot water'],
      allergens: [],
      isVegan: true,
      isCaffeinated: false,
      isPopular: false,
      temperature: 'Hot',
      calories: 1,
      icon: '🌼'
    },
    {
      id: 8,
      name: "Iced Tea",
      description: "Refreshing cold tea with lemon and ice",
      price: 39.99,
      category: 'tea',
      size: 'Large',
      ingredients: ['Black tea', 'Lemon', 'Ice', 'Sugar'],
      allergens: [],
      isVegan: true,
      isCaffeinated: true,
      isPopular: true,
      temperature: 'Cold',
      calories: 70,
      icon: '🧊'
    },

    // COLD DRINKS CATEGORY
    {
      id: 9,
      name: "Sparkling Water",
      description: "Refreshing sparkling water with a hint of lime",
      price: 25.99,
      category: 'cold',
      size: 'Medium',
      ingredients: ['Sparkling water', 'Lime'],
      allergens: [],
      isVegan: true,
      isCaffeinated: false,
      isPopular: false,
      temperature: 'Cold',
      calories: 0,
      icon: '💧'
    },
    {
      id: 10,
      name: "Soda",
      description: "Classic cola with ice and lemon wedge",
      price: 32.99,
      category: 'cold',
      size: 'Medium',
      ingredients: ['Cola', 'Ice', 'Lemon'],
      allergens: [],
      isVegan: true,
      isCaffeinated: true,
      isPopular: true,
      temperature: 'Cold',
      calories: 150,
      icon: '🥤'
    },
    {
      id: 11,
      name: "Milkshake",
      description: "Creamy vanilla milkshake topped with whipped cream",
      price: 65.99,
      category: 'cold',
      size: 'Large',
      ingredients: ['Ice cream', 'Milk', 'Vanilla', 'Whipped cream'],
      allergens: ['Dairy'],
      isVegan: false,
      isCaffeinated: false,
      isPopular: true,
      temperature: 'Cold',
      calories: 380,
      icon: '🥤'
    },

    // JUICE CATEGORY
    {
      id: 12,
      name: "Fresh Orange Juice",
      description: "Freshly squeezed orange juice packed with vitamin C",
      price: 45.99,
      category: 'juice',
      size: 'Medium',
      ingredients: ['Fresh oranges'],
      allergens: [],
      isVegan: true,
      isCaffeinated: false,
      isPopular: true,
      temperature: 'Cold',
      calories: 110,
      icon: '🍊'
    },
    {
      id: 13,
      name: "Apple Juice",
      description: "Pure apple juice made from crisp, fresh apples",
      price: 42.99,
      category: 'juice',
      size: 'Medium',
      ingredients: ['Fresh apples'],
      allergens: [],
      isVegan: true,
      isCaffeinated: false,
      isPopular: false,
      temperature: 'Cold',
      calories: 120,
      icon: '🍎'
    },
    {
      id: 14,
      name: "Berry Smoothie",
      description: "Blended mixed berries with yogurt and honey",
      price: 58.99,
      category: 'juice',
      size: 'Large',
      ingredients: ['Mixed berries', 'Yogurt', 'Honey', 'Ice'],
      allergens: ['Dairy'],
      isVegan: false,
      isCaffeinated: false,
      isPopular: true,
      temperature: 'Cold',
      calories: 180,
      icon: '🫐'
    },

    // SPECIALTY DRINKS
    {
      id: 15,
      name: "Hot Chocolate",
      description: "Rich hot chocolate topped with marshmallows",
      price: 48.99,
      category: 'specialty',
      size: 'Medium',
      ingredients: ['Cocoa powder', 'Milk', 'Sugar', 'Marshmallows'],
      allergens: ['Dairy'],
      isVegan: false,
      isCaffeinated: false,
      isPopular: true,
      temperature: 'Hot',
      calories: 240,
      icon: '🍫'
    },
    {
      id: 16,
      name: "Chai Latte",
      description: "Spiced tea latte with steamed milk and cinnamon",
      price: 55.99,
      category: 'specialty',
      size: 'Medium',
      ingredients: ['Chai tea', 'Steamed milk', 'Cinnamon', 'Spices'],
      allergens: ['Dairy'],
      isVegan: false,
      isCaffeinated: true,
      isPopular: false,
      temperature: 'Hot',
      calories: 190,
      icon: '🫖'
    },
    {
      id: 17,
      name: "Matcha Latte",
      description: "Premium matcha green tea with steamed milk",
      price: 62.99,
      category: 'specialty',
      size: 'Medium',
      ingredients: ['Matcha powder', 'Steamed milk', 'Sugar'],
      allergens: ['Dairy'],
      isVegan: false,
      isCaffeinated: true,
      isPopular: false,
      temperature: 'Both',
      calories: 160,
      icon: '🍵'
    },
    {
      id: 18,
      name: "Energy Drink",
      description: "Refreshing energy drink with natural caffeine boost",
      price: 49.99,
      category: 'specialty',
      size: 'Medium',
      ingredients: ['Caffeine', 'Taurine', 'B-vitamins', 'Natural flavors'],
      allergens: [],
      isVegan: true,
      isCaffeinated: true,
      isPopular: true,
      temperature: 'Cold',
      calories: 110,
      icon: '⚡'
    }
  ];

  // Filter items based on selected category
  const filteredItems = selectedCategory === 'all' 
    ? drinkItems 
    : drinkItems.filter(item => item.category === selectedCategory);

  const handleAddToCart = (item: DrinkItem) => {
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
        <Text style={styles.headerTitle}>Drinks Menu</Text>
      </View>

      {/* Drinks Info Banner */}
      <View style={styles.infoBanner}>
        <Text style={styles.bannerTitle}>☕ Fresh Beverages</Text>
        <Text style={styles.bannerSubtitle}>Coffee, tea, and refreshing drinks made fresh</Text>
      </View>

      {/* Category Filters */}
      <View style={styles.filterContainer}>
        <Text style={styles.filterLabel}>Categories:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {['all', 'coffee', 'tea', 'cold', 'juice', 'specialty'].map((category) => (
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

      {/* Drinks List */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {filteredItems.map((item) => (
          <View key={item.id} style={styles.drinkCard}>
            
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
              {item.isCaffeinated && (
                <View style={styles.caffeineBadge}>
                  <Text style={styles.caffeineText}>☕ CAFFEINE</Text>
                </View>
              )}
            </View>

            <View style={styles.drinkContent}>
              {/* Header */}
              <View style={styles.drinkHeader}>
                <Text style={styles.drinkIcon}>{item.icon}</Text>
                <View style={styles.drinkTitleContainer}>
                  <Text style={styles.drinkTitle}>{item.name}</Text>
                  <Text style={styles.drinkCategory}>
                    {item.category.toUpperCase()} • {item.size} • {item.temperature}
                  </Text>
                </View>
                <View style={styles.priceContainer}>
                  <Text style={styles.drinkPrice}>R{item.price.toFixed(2)}</Text>
                </View>
              </View>

              {/* Description */}
              <Text style={styles.drinkDescription}>{item.description}</Text>

              {/* Details Row */}
              <View style={styles.detailsRow}>
                <Text style={styles.detailText}>🔥 {item.calories} cal</Text>
                <Text style={styles.detailText}>📏 {item.size}</Text>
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
            <Text style={styles.noItemsIcon}>☕</Text>
            <Text style={styles.noItemsText}>No drinks found</Text>
            <Text style={styles.noItemsSubtext}>Try selecting a different category</Text>
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>☕ Why Choose Fresh Cafe Drinks?</Text>
          <Text style={styles.footerText}>
            • Premium quality coffee beans and tea leaves{'\n'}
            • Fresh ingredients and made-to-order beverages{'\n'}
            • Vegan and dietary options clearly marked{'\n'}
            • Various sizes available for every need{'\n'}
            • Hot and cold options for any weather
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
  drinkCard: {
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
  caffeineBadge: {
    backgroundColor: '#8D6E63',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  caffeineText: {
    color: 'white',
    fontSize: 9,
    fontWeight: 'bold',
  },
  drinkContent: {
    padding: 20,
    paddingTop: 35,
  },
  drinkHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  drinkIcon: {
    fontSize: 30,
    marginRight: 15,
  },
  drinkTitleContainer: {
    flex: 1,
  },
  drinkTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 3,
  },
  drinkCategory: {
    fontSize: 12,
    color: '#FF8C00',
    fontWeight: '600',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  drinkPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF8C00',
  },
  drinkDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 10,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 10,
    gap: 15,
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
