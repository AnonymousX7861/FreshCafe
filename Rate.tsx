import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, TextInput, Modal } from 'react-native';
import { useDatabase } from './database';

interface Rating {
  id: string;
  userId: string;
  category: 'app' | 'service' | 'food';
  rating: number;
  review: string;
  suggestions: string;
  createdAt: string;
}

interface RateProps {
  onBack: () => void;
}

export default function Rate({ onBack }: RateProps) {
  const { database, isLoaded } = useDatabase();
  const [ratings, setRatings] = useState<{
    app: Rating | null;
    service: Rating | null;
    food: Rating | null;
  }>({
    app: null,
    service: null,
    food: null,
  });
  
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'app' | 'service' | 'food' | null>(null);
  
  // Form states for rating
  const [currentRating, setCurrentRating] = useState({
    rating: 0,
    review: '',
    suggestions: '',
    foodItems: '',
    serverName: '',
  });

  const currentUserId = 'user_001'; // In real app, get from authentication

  const categories = {
    app: {
      title: 'Fresh Cafe App',
      icon: '📱',
      description: 'Rate the mobile application',
      suggestionPlaceholder: 'How can we improve the app? (e.g., new features, better navigation, performance improvements)',
    },
    service: {
      title: 'Customer Service',
      icon: '👥',
      description: 'Rate our customer service',
      suggestionPlaceholder: 'How can we improve our customer service? (e.g., faster response times, better training, additional support channels)',
    },
    food: {
      title: 'Food Quality',
      icon: '🍽️',
      description: 'Rate our food and beverages',
      suggestionPlaceholder: 'How can we improve our food? (e.g., new menu items, better ingredients, larger portions)',
    },
  };

  useEffect(() => {
    if (isLoaded) {
      // Load existing ratings (simulated)
      const existingRatings = {
        app: {
          id: 'rating_app_001',
          userId: currentUserId,
          category: 'app' as const,
          rating: 4,
          review: 'Great app overall! Easy to use and navigate. Love the search feature and the clean design.',
          suggestions: 'Would be nice to have dark mode and push notifications for order updates.',
          createdAt: '2024-11-10T14:30:00Z',
        },
        service: null,
        food: {
          id: 'rating_food_001',
          userId: currentUserId,
          category: 'food' as const,
          rating: 5,
          review: 'Amazing coffee and fresh food! The avocado toast is my favorite. Always consistent quality.',
          suggestions: 'Maybe add more vegan options and seasonal specials.',
          createdAt: '2024-11-11T09:15:00Z',
        },
      };
      setRatings(existingRatings);
    }
  }, [isLoaded]);

  const handleRateCategory = (category: 'app' | 'service' | 'food') => {
    setActiveCategory(category);
    
    // Pre-fill form if user has already rated this category
    const existingRating = ratings[category];
    if (existingRating) {
      setCurrentRating({
        rating: existingRating.rating,
        review: existingRating.review,
        suggestions: existingRating.suggestions,
        foodItems: '',
        serverName: '',
      });
    } else {
      setCurrentRating({
        rating: 0,
        review: '',
        suggestions: '',
        foodItems: '',
        serverName: '',
      });
    }
    
    setShowRatingModal(true);
  };

  const handleSubmitRating = () => {
    if (!activeCategory) return;
    
    if (currentRating.rating === 0) {
      Alert.alert('Error', 'Please select a rating');
      return;
    }
    
    if (!currentRating.review.trim()) {
      Alert.alert('Error', 'Please write a review');
      return;
    }

    const ratingId = ratings[activeCategory] 
      ? ratings[activeCategory]!.id 
      : `rating_${activeCategory}_${Date.now()}`;
    
    const newRating: Rating = {
      id: ratingId,
      userId: currentUserId,
      category: activeCategory,
      rating: currentRating.rating,
      review: currentRating.review.trim(),
      suggestions: currentRating.suggestions.trim(),
      createdAt: new Date().toISOString(),
    };

    // Update ratings state
    setRatings({
      ...ratings,
      [activeCategory]: newRating,
    });

    // In a real app, this would be saved to the database
    console.log('Rating saved:', newRating);

    setShowRatingModal(false);
    setActiveCategory(null);
    
    const action = ratings[activeCategory] ? 'updated' : 'submitted';
    Alert.alert(
      'Thank You!',
      `Your rating has been ${action}. We appreciate your feedback and will use it to improve our ${categories[activeCategory].title.toLowerCase()}.`,
      [{ text: 'OK' }]
    );
  };

  const renderStars = (rating: number, onPress?: (rating: number) => void, interactive = false) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <TouchableOpacity
          key={i}
          onPress={() => interactive && onPress && onPress(i)}
          disabled={!interactive}
          style={styles.starButton}
        >
          <Text style={[
            styles.star,
            i <= rating ? styles.starFilled : styles.starEmpty,
            interactive && styles.starInteractive,
          ]}>
            ★
          </Text>
        </TouchableOpacity>
      );
    }
    return <View style={styles.starsContainer}>{stars}</View>;
  };

  const getRatingText = (rating: number) => {
    switch (rating) {
      case 1: return 'Poor';
      case 2: return 'Fair';
      case 3: return 'Good';
      case 4: return 'Very Good';
      case 5: return 'Excellent';
      default: return 'No Rating';
    }
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 4) return '#4caf50'; // Green
    if (rating >= 3) return '#ff9800'; // Orange
    if (rating >= 2) return '#ff5722'; // Red-Orange
    if (rating >= 1) return '#f44336'; // Red
    return '#999'; // Gray
  };



  const getOverallRating = () => {
    const validRatings = Object.values(ratings).filter(r => r !== null) as Rating[];
    if (validRatings.length === 0) return 0;
    
    const sum = validRatings.reduce((total, rating) => total + rating.rating, 0);
    return Math.round((sum / validRatings.length) * 10) / 10; // Round to 1 decimal
  };

  if (!isLoaded) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Rate Us</Text>
        </View>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </View>
    );
  }

  const overallRating = getOverallRating();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Rate Us</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Overall Rating Summary */}
        <View style={styles.overallSection}>
          <Text style={styles.overallTitle}>Overall Experience</Text>
          {overallRating > 0 ? (
            <>
              <View style={styles.overallRatingContainer}>
                <Text style={[styles.overallRatingNumber, { color: getRatingColor(overallRating) }]}>
                  {overallRating.toFixed(1)}
                </Text>
                {renderStars(Math.round(overallRating))}
              </View>
              <Text style={styles.overallRatingText}>
                {getRatingText(Math.round(overallRating))}
              </Text>
            </>
          ) : (
            <Text style={styles.noRatingText}>No ratings yet</Text>
          )}
        </View>

        {/* Rating Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Rate Your Experience</Text>
          <Text style={styles.sectionDescription}>
            Help us improve by rating different aspects of Fresh Cafe
          </Text>
          
          {Object.entries(categories).map(([key, category]) => {
            const categoryKey = key as 'app' | 'service' | 'food';
            const userRating = ratings[categoryKey];
            
            return (
              <TouchableOpacity
                key={key}
                style={styles.categoryCard}
                onPress={() => handleRateCategory(categoryKey)}
              >
                <View style={styles.categoryHeader}>
                  <View style={styles.categoryInfo}>
                    <Text style={styles.categoryIcon}>{category.icon}</Text>
                    <View style={styles.categoryDetails}>
                      <Text style={styles.categoryTitle}>{category.title}</Text>
                      <Text style={styles.categoryDescription}>{category.description}</Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={styles.rateButton}
                    onPress={() => handleRateCategory(categoryKey)}
                  >
                    <Text style={styles.rateButtonText}>
                      Rate
                    </Text>
                  </TouchableOpacity>
                </View>
                
                {userRating ? (
                  <View style={styles.existingRating}>
                    <View style={styles.ratingRow}>
                      {renderStars(userRating.rating)}
                      <Text style={[styles.ratingScore, { color: getRatingColor(userRating.rating) }]}>
                        {userRating.rating}/5 - {getRatingText(userRating.rating)}
                      </Text>
                    </View>
                    <Text style={styles.reviewText} numberOfLines={2}>
                      "{userRating.review}"
                    </Text>
                    <Text style={styles.ratingDate}>
                      Rated on {new Date(userRating.createdAt).toLocaleDateString()}
                    </Text>
                  </View>
                ) : (
                  <View style={styles.noRating}>
                    <Text style={styles.noRatingText}>Not rated yet</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Quick Feedback */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => Alert.alert('Contact Support', 'In a real app, this would open a support chat or email')}
            >
              <Text style={styles.quickActionIcon}>💬</Text>
              <Text style={styles.quickActionText}>Contact Support</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => Alert.alert('Report Issue', 'In a real app, this would open an issue reporting form')}
            >
              <Text style={styles.quickActionIcon}>🐛</Text>
              <Text style={styles.quickActionText}>Report Issue</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => Alert.alert('Share App', 'In a real app, this would open sharing options')}
            >
              <Text style={styles.quickActionIcon}>📤</Text>
              <Text style={styles.quickActionText}>Share App</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Rating Modal */}
      <Modal
        visible={showRatingModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowRatingModal(false)}>
              <Text style={styles.modalCancelButton}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>
              {activeCategory ? `Rate ${categories[activeCategory].title}` : 'Rate'}
            </Text>
            <TouchableOpacity onPress={handleSubmitRating}>
              <Text style={styles.modalSaveButton}>Submit</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            {activeCategory && (
              <>
                {/* Rating Stars */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Your Rating</Text>
                  <View style={styles.ratingSection}>
                    {renderStars(currentRating.rating, (rating) => setCurrentRating({ ...currentRating, rating }), true)}
                    <Text style={[styles.ratingLabel, { color: getRatingColor(currentRating.rating) }]}>
                      {currentRating.rating > 0 ? `${currentRating.rating}/5 - ${getRatingText(currentRating.rating)}` : 'Tap to rate'}
                    </Text>
                  </View>
                </View>

                {/* Food Items Input - Only for Food Category */}
                {activeCategory === 'food' && (
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Specific Items (Optional)</Text>
                    <Text style={styles.sectionDescription}>
                      List the specific meals, drinks, or snacks you want to rate
                    </Text>
                    <TextInput
                      style={[styles.input, styles.textArea]}
                      placeholder="e.g., Cappuccino, Avocado Toast, Caesar Salad..."
                      value={currentRating.foodItems}
                      onChangeText={(text) => setCurrentRating({ ...currentRating, foodItems: text })}
                      multiline
                      numberOfLines={3}
                    />
                  </View>
                )}

                {/* Server Name Input - Only for Service Category */}
                {activeCategory === 'service' && (
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Server Name (Optional)</Text>
                    <Text style={styles.sectionDescription}>
                      Enter the name of the staff member who served you
                    </Text>
                    <TextInput
                      style={styles.input}
                      placeholder="e.g., Sarah, Mike, Jennifer..."
                      value={currentRating.serverName}
                      onChangeText={(text) => setCurrentRating({ ...currentRating, serverName: text })}
                    />
                  </View>
                )}

                {/* Review */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Your Review</Text>
                  <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder={`Share your experience with ${categories[activeCategory].title.toLowerCase()}...`}
                    value={currentRating.review}
                    onChangeText={(text) => setCurrentRating({ ...currentRating, review: text })}
                    multiline
                    numberOfLines={4}
                  />
                </View>

                {/* Suggestions */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Suggestions (Optional)</Text>
                  <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder={categories[activeCategory].suggestionPlaceholder}
                    value={currentRating.suggestions}
                    onChangeText={(text) => setCurrentRating({ ...currentRating, suggestions: text })}
                    multiline
                    numberOfLines={3}
                  />
                </View>
              </>
            )}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ff8c00',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 50,
  },
  backButton: {
    padding: 5,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  overallSection: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  overallTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  overallRatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  overallRatingNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    marginRight: 15,
  },
  overallRatingText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  categoryCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  categoryDetails: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  categoryDescription: {
    fontSize: 14,
    color: '#666',
  },
  rateButton: {
    backgroundColor: '#ff8c00',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  rateButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  existingRating: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 15,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  ratingScore: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 10,
  },
  reviewText: {
    fontSize: 14,
    color: '#333',
    fontStyle: 'italic',
    lineHeight: 20,
    marginBottom: 8,
  },
  ratingDate: {
    fontSize: 12,
    color: '#999',
  },
  noRating: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 15,
  },
  noRatingText: {
    fontSize: 14,
    color: '#999',
    marginBottom: 5,
  },
  aspectsText: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  starsContainer: {
    flexDirection: 'row',
  },
  starButton: {
    paddingHorizontal: 2,
  },
  star: {
    fontSize: 24,
    color: '#ddd',
  },
  starFilled: {
    color: '#ff8c00',
  },
  starEmpty: {
    color: '#ddd',
  },
  starInteractive: {
    fontSize: 32,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  quickActionButton: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
    textAlign: 'center',
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ff8c00',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 50,
  },
  modalCancelButton: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  modalTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalSaveButton: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  ratingSection: {
    alignItems: 'center',
    padding: 20,
  },
  ratingLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
  },
  aspectsList: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
  },
  aspectItem: {
    paddingVertical: 4,
  },
  aspectText: {
    fontSize: 14,
    color: '#333',
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  mealGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  mealOption: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 12,
    minWidth: '48%',
    borderWidth: 2,
    borderColor: '#eee',
    alignItems: 'center',
  },
  selectedMeal: {
    borderColor: '#ff8c00',
    backgroundColor: '#fff8f0',
  },
  mealCategory: {
    fontSize: 10,
    color: '#ff8c00',
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  mealName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 4,
  },
  mealPrice: {
    fontSize: 11,
    color: '#666',
  },
  selectedMealsText: {
    fontSize: 14,
    color: '#ff8c00',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 10,
  },
});
