import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';

interface SpecialsProps {
  onBack: () => void;
}

interface Special {
  id: number;
  title: string;
  description: string;
  originalPrice: number;
  specialPrice: number;
  discount: string;
  validUntil: string;
  category: 'coffee' | 'food' | 'combo';
  isLimited: boolean;
  icon: string;
}

export default function Specials({ onBack }: SpecialsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Sample daily specials data
  const todaysSpecials: Special[] = [
    {
      id: 1,
      title: "Monday Morning Boost",
      description: "Large coffee + fresh croissant combo",
      originalPrice: 127.50,
      specialPrice: 104.85,
      discount: "18% OFF",
      validUntil: "Today only - 11:59 PM",
      category: 'combo',
      isLimited: true,
      icon: "☕"
    },
    {
      id: 2,
      title: "Fresh Brew Special",
      description: "Premium Colombian coffee with extra shot",
      originalPrice: 78.75,
      specialPrice: 59.85,
      discount: "24% OFF",
      validUntil: "Available all day",
      category: 'coffee',
      isLimited: false,
      icon: "☕"
    },
    {
      id: 3,
      title: "Gourmet Sandwich Deal",
      description: "Turkey avocado sandwich + chips + drink",
      originalPrice: 194.85,
      specialPrice: 149.85,
      discount: "23% OFF",
      validUntil: "Until 3:00 PM",
      category: 'food',
      isLimited: true,
      icon: "🥪"
    },
    {
      id: 4,
      title: "Afternoon Delight",
      description: "Any pastry + hot tea combination",
      originalPrice: 101.25,
      specialPrice: 74.85,
      discount: "26% OFF",
      validUntil: "2:00 PM - 6:00 PM",
      category: 'combo',
      isLimited: true,
      icon: "🧁"
    },
    {
      id: 5,
      title: "Iced Coffee Blast",
      description: "Large iced coffee with your choice of flavor",
      originalPrice: 67.50,
      specialPrice: 44.85,
      discount: "34% OFF",
      validUntil: "Hot weather special - Today only",
      category: 'coffee',
      isLimited: false,
      icon: "🧊"
    },
    {
      id: 6,
      title: "Power Breakfast",
      description: "Egg sandwich + coffee + fresh fruit bowl",
      originalPrice: 168.75,
      specialPrice: 127.35,
      discount: "25% OFF",
      validUntil: "6:00 AM - 11:00 AM",
      category: 'combo',
      isLimited: true,
      icon: "🍳"
    }
  ];

  // Filter specials based on selected category
  const filteredSpecials = selectedCategory === 'all' 
    ? todaysSpecials 
    : todaysSpecials.filter(special => special.category === selectedCategory);

  const handleAddToCart = (special: Special) => {
    console.log(`Added ${special.title} to cart`);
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
        <Text style={styles.headerTitle}>Daily Specials</Text>
      </View>

      {/* Today's Date Banner */}
      <View style={styles.dateBanner}>
        <Text style={styles.dateText}>Today's Specials - {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</Text>
        <Text style={styles.specialCount}>{filteredSpecials.length} Amazing Deals Available!</Text>
      </View>

      {/* Category Filter */}
      <View style={styles.categoryContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
          {['all', 'coffee', 'food', 'combo'].map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.selectedCategoryButton
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.categoryButtonText,
                selectedCategory === category && styles.selectedCategoryText
              ]}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Specials List */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {filteredSpecials.map((special) => (
          <View key={special.id} style={styles.specialCard}>
            
            {/* Limited Time Badge */}
            {special.isLimited && (
              <View style={styles.limitedBadge}>
                <Text style={styles.limitedText}>LIMITED TIME</Text>
              </View>
            )}

            {/* Discount Badge */}
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{special.discount}</Text>
            </View>

            <View style={styles.specialContent}>
              {/* Icon and Title */}
              <View style={styles.specialHeader}>
                <Text style={styles.specialIcon}>{special.icon}</Text>
                <View style={styles.specialTitleContainer}>
                  <Text style={styles.specialTitle}>{special.title}</Text>
                  <Text style={styles.specialDescription}>{special.description}</Text>
                </View>
              </View>

              {/* Pricing */}
              <View style={styles.pricingContainer}>
                <Text style={styles.originalPrice}>R{special.originalPrice.toFixed(2)}</Text>
                <Text style={styles.specialPrice}>R{special.specialPrice.toFixed(2)}</Text>
                <Text style={styles.savings}>Save R{(special.originalPrice - special.specialPrice).toFixed(2)}</Text>
              </View>

              {/* Validity */}
              <Text style={styles.validUntil}>⏰ {special.validUntil}</Text>

              {/* Add to Cart Button */}
              <TouchableOpacity 
                style={styles.addToCartButton}
                onPress={() => handleAddToCart(special)}
              >
                <Text style={styles.addToCartText}>Add to Cart - R{special.specialPrice.toFixed(2)}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* No specials message */}
        {filteredSpecials.length === 0 && (
          <View style={styles.noSpecialsContainer}>
            <Text style={styles.noSpecialsIcon}>😔</Text>
            <Text style={styles.noSpecialsText}>No specials found for this category</Text>
            <Text style={styles.noSpecialsSubtext}>Try selecting a different category or check back later!</Text>
          </View>
        )}

        {/* Footer Info */}
        <View style={styles.footerInfo}>
          <Text style={styles.footerTitle}>🎯 About Our Daily Specials</Text>
          <Text style={styles.footerText}>
            Fresh Cafe offers new daily specials every day! Our specials are carefully crafted to give you the best value 
            while introducing you to new flavors and combinations. Limited time offers are available while supplies last.
          </Text>
          <Text style={styles.footerText}>
            💡 Pro Tip: Follow us on social media to get notified about exclusive flash specials throughout the day!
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
  dateBanner: {
    backgroundColor: '#FFF3E6',
    padding: 15,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#FFE0B3',
  },
  dateText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#B8660A',
    marginBottom: 5,
  },
  specialCount: {
    fontSize: 14,
    color: '#FF8C00',
    fontWeight: '600',
  },
  categoryContainer: {
    backgroundColor: 'white',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  categoryScroll: {
    paddingHorizontal: 15,
  },
  categoryButton: {
    backgroundColor: '#f8f8f8',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  selectedCategoryButton: {
    backgroundColor: '#FF8C00',
    borderColor: '#FF8C00',
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  selectedCategoryText: {
    color: 'white',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 15,
    paddingBottom: 30,
  },
  specialCard: {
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
  limitedBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 1,
  },
  limitedText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  discountBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#4CAF50',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    zIndex: 1,
  },
  discountText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  specialContent: {
    padding: 20,
    paddingTop: 35,
  },
  specialHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  specialIcon: {
    fontSize: 30,
    marginRight: 15,
  },
  specialTitleContainer: {
    flex: 1,
  },
  specialTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  specialDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  pricingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  originalPrice: {
    fontSize: 16,
    color: '#999',
    textDecorationLine: 'line-through',
    marginRight: 10,
  },
  specialPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF8C00',
    marginRight: 10,
  },
  savings: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  validUntil: {
    fontSize: 12,
    color: '#FF6B6B',
    fontStyle: 'italic',
    marginBottom: 15,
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
  noSpecialsContainer: {
    alignItems: 'center',
    paddingVertical: 50,
  },
  noSpecialsIcon: {
    fontSize: 50,
    marginBottom: 15,
  },
  noSpecialsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 5,
  },
  noSpecialsSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  footerInfo: {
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
    marginBottom: 10,
  },
});
