import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';

interface MealProps {
  onBack: () => void;
}

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'breakfast' | 'lunch';
  type: 'main' | 'side' | 'combo';
  ingredients: string[];
  allergens: string[];
  isVegetarian: boolean;
  isPopular: boolean;
  preparationTime: string;
  calories: number;
  icon: string;
}

export default function Meal({ onBack }: MealProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');

  // Comprehensive menu items for breakfast and lunch
  const menuItems: MenuItem[] = [
    // BREAKFAST ITEMS
    {
      id: 1,
      name: "Classic Pancake Stack",
      description: "Fluffy buttermilk pancakes served with maple syrup, butter, and fresh berries",
      price: 149.99,
      category: 'breakfast',
      type: 'main',
      ingredients: ['Buttermilk', 'Flour', 'Eggs', 'Maple syrup', 'Fresh berries', 'Butter'],
      allergens: ['Gluten', 'Eggs', 'Dairy'],
      isVegetarian: true,
      isPopular: true,
      preparationTime: '12-15 min',
      calories: 520,
      icon: '🥞'
    },
    {
      id: 2,
      name: "Fresh Cafe Benedict",
      description: "Poached eggs on English muffin with Canadian bacon and hollandaise sauce",
      price: 209.99,
      category: 'breakfast',
      type: 'main',
      ingredients: ['Poached eggs', 'English muffin', 'Canadian bacon', 'Hollandaise sauce'],
      allergens: ['Gluten', 'Eggs', 'Dairy'],
      isVegetarian: false,
      isPopular: true,
      preparationTime: '15-18 min',
      calories: 580,
      icon: '🍳'
    },
    {
      id: 3,
      name: "Avocado Toast Supreme",
      description: "Sourdough bread topped with smashed avocado, cherry tomatoes, and feta cheese",
      price: 134.99,
      category: 'breakfast',
      type: 'main',
      ingredients: ['Sourdough bread', 'Avocado', 'Cherry tomatoes', 'Feta cheese', 'Olive oil'],
      allergens: ['Gluten', 'Dairy'],
      isVegetarian: true,
      isPopular: true,
      preparationTime: '8-10 min',
      calories: 380,
      icon: '🥑'
    },
    {
      id: 4,
      name: "Breakfast Burrito",
      description: "Scrambled eggs, bacon, cheese, and hash browns wrapped in a flour tortilla",
      price: 164.99,
      category: 'breakfast',
      type: 'combo',
      ingredients: ['Eggs', 'Bacon', 'Cheddar cheese', 'Hash browns', 'Flour tortilla'],
      allergens: ['Gluten', 'Eggs', 'Dairy'],
      isVegetarian: false,
      isPopular: false,
      preparationTime: '10-12 min',
      calories: 650,
      icon: '🌯'
    },
    {
      id: 5,
      name: "Greek Yogurt Parfait",
      description: "Layers of Greek yogurt, granola, honey, and seasonal fresh fruits",
      price: 119.99,
      category: 'breakfast',
      type: 'side',
      ingredients: ['Greek yogurt', 'Granola', 'Honey', 'Fresh fruits', 'Nuts'],
      allergens: ['Dairy', 'Nuts'],
      isVegetarian: true,
      isPopular: false,
      preparationTime: '5 min',
      calories: 290,
      icon: '🍯'
    },
    {
      id: 6,
      name: "Oatmeal Bowl",
      description: "Steel-cut oats topped with fresh berries, nuts, and brown sugar",
      price: 104.99,
      category: 'breakfast',
      type: 'main',
      ingredients: ['Steel-cut oats', 'Fresh berries', 'Mixed nuts', 'Brown sugar', 'Cinnamon'],
      allergens: ['Nuts'],
      isVegetarian: true,
      isPopular: false,
      preparationTime: '8 min',
      calories: 320,
      icon: '🥣'
    },

    // LUNCH ITEMS
    {
      id: 7,
      name: "Fresh Cafe Club Sandwich",
      description: "Triple-decker with turkey, bacon, lettuce, tomato, and mayo on toasted bread",
      price: 194.99,
      category: 'lunch',
      type: 'main',
      ingredients: ['Turkey breast', 'Bacon', 'Lettuce', 'Tomato', 'Mayo', 'Toasted bread'],
      allergens: ['Gluten'],
      isVegetarian: false,
      isPopular: true,
      preparationTime: '10-12 min',
      calories: 540,
      icon: '🥪'
    },
    {
      id: 8,
      name: "Grilled Chicken Caesar Salad",
      description: "Crisp romaine lettuce with grilled chicken, parmesan, croutons, and Caesar dressing",
      price: 179.99,
      category: 'lunch',
      type: 'main',
      ingredients: ['Grilled chicken', 'Romaine lettuce', 'Parmesan cheese', 'Croutons', 'Caesar dressing'],
      allergens: ['Gluten', 'Dairy'],
      isVegetarian: false,
      isPopular: true,
      preparationTime: '8-10 min',
      calories: 420,
      icon: '🥗'
    },
    {
      id: 9,
      name: "BBQ Pulled Pork Sandwich",
      description: "Slow-cooked pulled pork with BBQ sauce, coleslaw, and pickles on brioche bun",
      price: 209.99,
      category: 'lunch',
      type: 'main',
      ingredients: ['Pulled pork', 'BBQ sauce', 'Coleslaw', 'Pickles', 'Brioche bun'],
      allergens: ['Gluten'],
      isVegetarian: false,
      isPopular: false,
      preparationTime: '12-15 min',
      calories: 620,
      icon: '🍖'
    },
    {
      id: 10,
      name: "Mediterranean Bowl",
      description: "Quinoa bowl with grilled vegetables, hummus, feta cheese, and tahini dressing",
      price: 164.99,
      category: 'lunch',
      type: 'main',
      ingredients: ['Quinoa', 'Grilled vegetables', 'Hummus', 'Feta cheese', 'Tahini dressing'],
      allergens: ['Dairy'],
      isVegetarian: true,
      isPopular: true,
      preparationTime: '10 min',
      calories: 480,
      icon: '🍲'
    },
    {
      id: 11,
      name: "Fish & Chips",
      description: "Beer-battered cod with seasoned fries and tartar sauce",
      price: 239.99,
      category: 'lunch',
      type: 'combo',
      ingredients: ['Cod fish', 'Beer batter', 'Seasoned fries', 'Tartar sauce'],
      allergens: ['Gluten', 'Fish'],
      isVegetarian: false,
      isPopular: false,
      preparationTime: '15-18 min',
      calories: 720,
      icon: '🐟'
    },
    {
      id: 12,
      name: "Caprese Panini",
      description: "Fresh mozzarella, tomatoes, basil, and balsamic glaze on ciabatta bread",
      price: 149.99,
      category: 'lunch',
      type: 'main',
      ingredients: ['Fresh mozzarella', 'Tomatoes', 'Fresh basil', 'Balsamic glaze', 'Ciabatta bread'],
      allergens: ['Gluten', 'Dairy'],
      isVegetarian: true,
      isPopular: false,
      preparationTime: '8-10 min',
      calories: 390,
      icon: '🧀'
    },
    {
      id: 13,
      name: "Soup & Salad Combo",
      description: "Daily soup served with house salad and choice of dressing",
      price: 134.99,
      category: 'lunch',
      type: 'combo',
      ingredients: ['Daily soup', 'Mixed greens', 'Cherry tomatoes', 'Cucumbers', 'Choice of dressing'],
      allergens: ['Varies by soup'],
      isVegetarian: true,
      isPopular: false,
      preparationTime: '5-8 min',
      calories: 280,
      icon: '🍜'
    },
    {
      id: 14,
      name: "Loaded Nachos",
      description: "Tortilla chips with cheese sauce, jalapeños, sour cream, and guacamole",
      price: 179.99,
      category: 'lunch',
      type: 'side',
      ingredients: ['Tortilla chips', 'Cheese sauce', 'Jalapeños', 'Sour cream', 'Guacamole'],
      allergens: ['Dairy'],
      isVegetarian: true,
      isPopular: true,
      preparationTime: '8 min',
      calories: 580,
      icon: '🌶️'
    }
  ];

  // Filter items based on selected category and type
  const filteredItems = menuItems.filter(item => {
    const categoryMatch = selectedCategory === 'all' || item.category === selectedCategory;
    const typeMatch = selectedType === 'all' || item.type === selectedType;
    return categoryMatch && typeMatch;
  });

  const handleAddToCart = (item: MenuItem) => {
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
        <Text style={styles.headerTitle}>Meals Menu</Text>
      </View>

      {/* Menu Info Banner */}
      <View style={styles.infoBanner}>
        <Text style={styles.bannerTitle}>🍽️ Fresh Breakfast & Lunch</Text>
        <Text style={styles.bannerSubtitle}>Made fresh daily with premium ingredients</Text>
      </View>

      {/* Category Filters */}
      <View style={styles.filterContainer}>
        <Text style={styles.filterLabel}>Meal Time:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {['all', 'breakfast', 'lunch'].map((category) => (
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

      {/* Type Filters */}
      <View style={styles.filterContainer}>
        <Text style={styles.filterLabel}>Type:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {['all', 'main', 'side', 'combo'].map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.filterButton,
                selectedType === type && styles.selectedFilterButton
              ]}
              onPress={() => setSelectedType(type)}
            >
              <Text style={[
                styles.filterButtonText,
                selectedType === type && styles.selectedFilterText
              ]}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Menu Items */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {filteredItems.map((item) => (
          <View key={item.id} style={styles.menuCard}>
            
            {/* Popular Badge */}
            {item.isPopular && (
              <View style={styles.popularBadge}>
                <Text style={styles.popularText}>POPULAR</Text>
              </View>
            )}

            {/* Vegetarian Badge */}
            {item.isVegetarian && (
              <View style={styles.vegetarianBadge}>
                <Text style={styles.vegetarianText}>🌱 VEG</Text>
              </View>
            )}

            <View style={styles.menuContent}>
              {/* Header */}
              <View style={styles.menuHeader}>
                <Text style={styles.menuIcon}>{item.icon}</Text>
                <View style={styles.menuTitleContainer}>
                  <Text style={styles.menuTitle}>{item.name}</Text>
                  <Text style={styles.menuCategory}>
                    {item.category.toUpperCase()} • {item.type.toUpperCase()}
                  </Text>
                </View>
                <View style={styles.priceContainer}>
                  <Text style={styles.menuPrice}>R{item.price.toFixed(2)}</Text>
                </View>
              </View>

              {/* Description */}
              <Text style={styles.menuDescription}>{item.description}</Text>

              {/* Details Row */}
              <View style={styles.detailsRow}>
                <Text style={styles.detailText}>⏱️ {item.preparationTime}</Text>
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
            <Text style={styles.noItemsIcon}>🍽️</Text>
            <Text style={styles.noItemsText}>No meals found</Text>
            <Text style={styles.noItemsSubtext}>Try adjusting your filters to see more options</Text>
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>🌟 Why Choose Fresh Cafe Meals?</Text>
          <Text style={styles.footerText}>
            • All meals prepared fresh daily with premium ingredients{'\n'}
            • Vegetarian and dietary options clearly marked{'\n'}
            • Nutritional information provided for health-conscious choices{'\n'}
            • Quick preparation times for busy schedules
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
  menuCard: {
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
  vegetarianBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 1,
  },
  vegetarianText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  menuContent: {
    padding: 20,
    paddingTop: 35,
  },
  menuHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  menuIcon: {
    fontSize: 30,
    marginRight: 15,
  },
  menuTitleContainer: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 3,
  },
  menuCategory: {
    fontSize: 12,
    color: '#FF8C00',
    fontWeight: '600',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  menuPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF8C00',
  },
  menuDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 10,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
