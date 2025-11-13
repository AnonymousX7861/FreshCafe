import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, SafeAreaView, ScrollView, TouchableOpacity, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Define types for cart items
interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
  image?: string;
}

interface Discount {
  id: string;
  name: string;
  type: 'percentage' | 'fixed';
  value: number;
  minAmount?: number;
  applicable: boolean;
}

interface CartProps {
  onBack?: () => void;
  onCheckout?: () => void;
  loyaltyPoints?: number;
  isLoggedIn?: boolean;
}

export default function Cart({ onBack, onCheckout, loyaltyPoints = 1250, isLoggedIn = true }: CartProps) {
  // Sample cart items (in a real app, this would come from context/state management)
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: '1',
      name: 'Grilled Chicken Sandwich',
      price: 194.99,
      quantity: 2,
      category: 'meals',
    },
    {
      id: '2',
      name: 'Caesar Salad',
      price: 149.99,
      quantity: 1,
      category: 'meals',
    },
    {
      id: '3',
      name: 'Fresh Coffee',
      price: 67.50,
      quantity: 3,
      category: 'drinks',
    },
    {
      id: '4',
      name: 'Chocolate Croissant',
      price: 48.75,
      quantity: 2,
      category: 'snacks',
    },
  ]);

  // Loyalty-based discount tiers
  const getLoyaltyDiscounts = (points: number, subtotal: number) => {
    const discounts: Discount[] = [];
    
    if (!isLoggedIn) {
      return discounts;
    }

    // Bronze Tier: 500+ points = 5% discount
    if (points >= 500) {
      discounts.push({
        id: 'bronze',
        name: 'Bronze Member (5% off)',
        type: 'percentage',
        value: 5,
        applicable: true,
      });
    }

    // Silver Tier: 1000+ points = 10% discount (replaces bronze)
    if (points >= 1000) {
      // Remove bronze discount
      const bronzeIndex = discounts.findIndex(d => d.id === 'bronze');
      if (bronzeIndex > -1) discounts.splice(bronzeIndex, 1);
      
      discounts.push({
        id: 'silver',
        name: 'Silver Member (10% off)',
        type: 'percentage',
        value: 10,
        applicable: true,
      });
    }

    // Gold Tier: 2000+ points = 15% discount (replaces silver)
    if (points >= 2000) {
      // Remove silver discount
      const silverIndex = discounts.findIndex(d => d.id === 'silver');
      if (silverIndex > -1) discounts.splice(silverIndex, 1);
      
      discounts.push({
        id: 'gold',
        name: 'Gold Member (15% off)',
        type: 'percentage',
        value: 15,
        applicable: true,
      });
    }

    // Platinum Tier: 5000+ points = 20% discount (replaces gold)
    if (points >= 5000) {
      // Remove gold discount
      const goldIndex = discounts.findIndex(d => d.id === 'gold');
      if (goldIndex > -1) discounts.splice(goldIndex, 1);
      
      discounts.push({
        id: 'platinum',
        name: 'Platinum Member (20% off)',
        type: 'percentage',
        value: 20,
        applicable: true,
      });
    }

    // Bonus discount for high orders
    if (subtotal >= 50 && points >= 1000) {
      discounts.push({
        id: 'highOrder',
        name: 'Big Order Bonus (R75 off)',
        type: 'fixed',
        value: 5,
        applicable: true,
      });
    }

    // Point redemption: Use 100 points = R15 off (up to 20% of subtotal)
    const maxPointsRedemption = Math.floor(subtotal * 0.2 * 100); // Max 20% of subtotal in points
    const availablePointsRedemption = Math.min(points, maxPointsRedemption);
    const pointsDiscountValue = Math.floor(availablePointsRedemption / 100);
    
    if (pointsDiscountValue > 0 && points >= 100) {
      discounts.push({
        id: 'pointsRedemption',
        name: `Redeem ${pointsDiscountValue * 100 / 15} Points (R${pointsDiscountValue} off)`,
        type: 'fixed',
        value: pointsDiscountValue,
        applicable: true,
      });
    }

    return discounts;
  };

  // Calculate totals first
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.15; // 15% tax rate

  // Get applicable discounts based on current subtotal and loyalty points
  const applicableDiscounts = getLoyaltyDiscounts(loyaltyPoints, subtotal).filter(discount => {
    if (!discount.applicable) return false;
    if (discount.minAmount && subtotal < discount.minAmount) return false;
    return true;
  });

  const totalDiscount = applicableDiscounts.reduce((sum, discount) => {
    if (discount.type === 'percentage') {
      return sum + (subtotal * discount.value / 100);
    } else {
      return sum + discount.value;
    }
  }, 0);

  const finalTotal = subtotal + tax - totalDiscount;

  // Update item quantity
  const updateQuantity = (id: string, change: number) => {
    setCartItems(prev => 
      prev.map(item => {
        if (item.id === id) {
          const newQuantity = Math.max(0, item.quantity + change);
          return newQuantity === 0 ? null : { ...item, quantity: newQuantity };
        }
        return item;
      }).filter(Boolean) as CartItem[]
    );
  };

  // Remove item from cart
  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  // Group items by category
  const groupedItems = cartItems.reduce((groups, item) => {
    const category = item.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(item);
    return groups;
  }, {} as Record<string, CartItem[]>);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#FF8C00" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Cart</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        {/* Cart Items by Category */}
        {Object.entries(groupedItems).map(([category, items]) => (
          <View key={category} style={styles.categorySection}>
            <Text style={styles.categoryTitle}>
              {category.charAt(0).toUpperCase() + category.slice(1)} 
              ({items.reduce((sum, item) => sum + item.quantity, 0)} items)
            </Text>
            
            {items.map((item) => (
              <View key={item.id} style={styles.cartItem}>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>R{item.price.toFixed(2)} each</Text>
                </View>
                
                <View style={styles.quantityControls}>
                  <TouchableOpacity 
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(item.id, -1)}
                  >
                    <Text style={styles.quantityButtonText}>-</Text>
                  </TouchableOpacity>
                  
                  <Text style={styles.quantity}>{item.quantity}</Text>
                  
                  <TouchableOpacity 
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(item.id, 1)}
                  >
                    <Text style={styles.quantityButtonText}>+</Text>
                  </TouchableOpacity>
                </View>
                
                <View style={styles.itemTotal}>
                  <Text style={styles.itemTotalPrice}>
                    R{(item.price * item.quantity).toFixed(2)}
                  </Text>
                  <TouchableOpacity 
                    style={styles.removeButton}
                    onPress={() => removeItem(item.id)}
                  >
                    <Text style={styles.removeButtonText}>🗑️</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        ))}

        {/* Loyalty Points Display */}
        {isLoggedIn && (
          <View style={styles.loyaltySection}>
            <Text style={styles.loyaltySectionTitle}>Loyalty Status</Text>
            <View style={styles.loyaltyInfo}>
              <View style={styles.pointsDisplay}>
                <Text style={styles.currentPoints}>{loyaltyPoints}</Text>
                <Text style={styles.pointsLabel}>Current Points</Text>
              </View>
              <View style={styles.tierDisplay}>
                <Text style={styles.tierBadge}>
                  {loyaltyPoints >= 5000 ? '💎 PLATINUM' :
                   loyaltyPoints >= 2000 ? '🥇 GOLD' :
                   loyaltyPoints >= 1000 ? '🥈 SILVER' :
                   loyaltyPoints >= 500 ? '🥉 BRONZE' : '⭐ MEMBER'}
                </Text>
                <Text style={styles.tierLabel}>
                  {loyaltyPoints >= 5000 ? '20% Member Discount' :
                   loyaltyPoints >= 2000 ? '15% Member Discount' :
                   loyaltyPoints >= 1000 ? '10% Member Discount' :
                   loyaltyPoints >= 500 ? '5% Member Discount' : 'Earn 500+ for Bronze'}
                </Text>
              </View>
            </View>
            <Text style={styles.earnPointsText}>
              You'll earn {Math.round(subtotal * 10)} points from this order!
            </Text>
          </View>
        )}

        {/* Order Summary */}
        <View style={styles.summarySection}>
          <Text style={styles.summaryTitle}>Order Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal:</Text>
            <Text style={styles.summaryValue}>R{subtotal.toFixed(2)}</Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax (15%):</Text>
            <Text style={styles.summaryValue}>R{tax.toFixed(2)}</Text>
          </View>
          
          {/* Applied Discounts */}
          {applicableDiscounts.length > 0 && (
            <>
              <View style={styles.discountSection}>
                <Text style={styles.discountTitle}>Applied Discounts:</Text>
                {applicableDiscounts.map((discount) => (
                  <View key={discount.id} style={styles.discountRow}>
                    <Text style={styles.discountName}>{discount.name}</Text>
                    <Text style={styles.discountValue}>
                      -{discount.type === 'percentage' 
                        ? `R${(subtotal * discount.value / 100).toFixed(2)}` 
                        : `R${discount.value.toFixed(2)}`}
                    </Text>
                  </View>
                ))}
              </View>
            </>
          )}
          
          <View style={styles.divider} />
          
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalValue}>R{finalTotal.toFixed(2)}</Text>
          </View>
          
          {totalDiscount > 0 && (
            <Text style={styles.savingsText}>
              You saved R{totalDiscount.toFixed(2)}!
            </Text>
          )}
        </View>

        {/* Checkout Button */}
        <TouchableOpacity style={styles.checkoutButton} onPress={onCheckout}>
          <Text style={styles.checkoutButtonText}>
            Proceed to Checkout - R{finalTotal.toFixed(2)}
          </Text>
        </TouchableOpacity>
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
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  backButton: {
    padding: 10,
  },
  backButtonText: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  placeholder: {
    width: 44,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  categorySection: {
    marginBottom: 25,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF8C00',
    marginBottom: 15,
  },
  cartItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 14,
    color: '#666',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 15,
  },
  quantityButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FF8C00',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  quantity: {
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 15,
    minWidth: 20,
    textAlign: 'center',
  },
  itemTotal: {
    alignItems: 'flex-end',
  },
  itemTotalPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  removeButton: {
    padding: 5,
  },
  removeButtonText: {
    fontSize: 16,
  },
  summarySection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginTop: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#666',
  },
  summaryValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  discountSection: {
    marginTop: 10,
    marginBottom: 10,
  },
  discountTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4CAF50',
    marginBottom: 8,
  },
  discountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  discountName: {
    fontSize: 14,
    color: '#4CAF50',
  },
  discountValue: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 15,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF8C00',
  },
  savingsText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  checkoutButton: {
    backgroundColor: '#FF8C00',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  checkoutButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  loyaltySection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  loyaltySectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  loyaltyInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  pointsDisplay: {
    alignItems: 'center',
  },
  currentPoints: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF8C00',
  },
  pointsLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  tierDisplay: {
    alignItems: 'center',
    flex: 1,
    marginLeft: 20,
  },
  tierBadge: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 4,
  },
  tierLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  earnPointsText: {
    fontSize: 14,
    color: '#4CAF50',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});
