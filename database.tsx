import { useState, useEffect } from 'react';

// User Profile Interface
interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  dateOfBirth?: string;
  profilePicture?: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  createdAt: string;
  lastLoginAt: string;
}

// Address Interface
interface Address {
  id: string;
  userId: string;
  type: 'home' | 'work' | 'other';
  label: string;
  street: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

// Payment Card Interface
interface PaymentCard {
  id: string;
  userId: string;
  cardType: 'visa' | 'mastercard' | 'amex' | 'discovery';
  cardHolderName: string;
  cardNumber: string; // Encrypted/masked for security
  expiryMonth: string;
  expiryYear: string;
  cvv?: string; // Never store CVV in production
  isDefault: boolean;
  nickname?: string;
  addedAt: string;
}

// Bank Account Interface
interface BankAccount {
  id: string;
  userId: string;
  bankName: string;
  accountHolderName: string;
  accountNumber: string; // Encrypted for security
  branchCode: string;
  accountType: 'checking' | 'savings';
  isDefault: boolean;
  isVerified: boolean;
  addedAt: string;
}

// Loyalty Points Interface
interface LoyaltyPoints {
  id: string;
  userId: string;
  currentPoints: number;
  totalEarnedPoints: number;
  totalRedeemedPoints: number;
  tierLevel: 'bronze' | 'silver' | 'gold' | 'platinum';
  tierProgress: number; // Percentage to next tier
  pointsToNextTier: number;
  lastUpdated: string;
}

// Purchase History Interface
interface PurchaseHistory {
  id: string;
  userId: string;
  orderNumber: string;
  items: PurchaseItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: string;
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  orderStatus: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  pointsEarned: number;
  pointsRedeemed: number;
  orderDate: string;
  deliveryAddress?: Address;
}

// Purchase Item Interface
interface PurchaseItem {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  specialInstructions?: string;
}

// Preferences Interface
interface UserPreferences {
  id: string;
  userId: string;
  notifications: {
    orderUpdates: boolean;
    promotions: boolean;
    loyaltyRewards: boolean;
    newsletter: boolean;
  };
  dietary: {
    vegetarian: boolean;
    vegan: boolean;
    glutenFree: boolean;
    dairyFree: boolean;
    nutAllergy: boolean;
  };
  favoriteItems: string[]; // Array of item IDs
  preferredPaymentMethod?: string;
  preferredDeliveryAddress?: string;
}

// Coupons Interface
interface UserCoupons {
  id: string;
  userId: string;
  couponCode: string;
  title: string;
  description: string;
  discountType: 'percentage' | 'fixed' | 'freeItem';
  discountValue: number;
  minimumAmount?: number;
  expiryDate: string;
  isUsed: boolean;
  usedAt?: string;
  category?: string;
}

// Main Database Class
class FreshCafeDatabase {
  private static instance: FreshCafeDatabase;
  private users: Map<string, UserProfile> = new Map();
  private addresses: Map<string, Address[]> = new Map();
  private paymentCards: Map<string, PaymentCard[]> = new Map();
  private bankAccounts: Map<string, BankAccount[]> = new Map();
  private loyaltyPoints: Map<string, LoyaltyPoints> = new Map();
  private purchaseHistory: Map<string, PurchaseHistory[]> = new Map();
  private userPreferences: Map<string, UserPreferences> = new Map();
  private userCoupons: Map<string, UserCoupons[]> = new Map();

  private constructor() {
    this.initializeSampleData();
  }

  // Singleton pattern
  public static getInstance(): FreshCafeDatabase {
    if (!FreshCafeDatabase.instance) {
      FreshCafeDatabase.instance = new FreshCafeDatabase();
    }
    return FreshCafeDatabase.instance;
  }

  // Initialize with sample data
  private initializeSampleData() {
    // Sample User
    const sampleUser: UserProfile = {
      id: 'user_001',
      email: 'john.doe@example.com',
      firstName: 'John',
      lastName: 'Doe',
      phone: '+27 82 123 4567',
      dateOfBirth: '1990-05-15',
      isEmailVerified: true,
      isPhoneVerified: true,
      createdAt: '2024-01-15T10:00:00Z',
      lastLoginAt: new Date().toISOString(),
    };
    this.users.set(sampleUser.id, sampleUser);

    // Sample Addresses
    const sampleAddresses: Address[] = [
      {
        id: 'addr_001',
        userId: 'user_001',
        type: 'home',
        label: 'Home',
        street: '123 Oak Street, Suburb',
        city: 'Cape Town',
        province: 'Western Cape',
        postalCode: '8001',
        country: 'South Africa',
        isDefault: true,
      },
      {
        id: 'addr_002',
        userId: 'user_001',
        type: 'work',
        label: 'Office',
        street: '456 Business Park, CBD',
        city: 'Cape Town',
        province: 'Western Cape',
        postalCode: '8000',
        country: 'South Africa',
        isDefault: false,
      },
    ];
    this.addresses.set('user_001', sampleAddresses);

    // Sample Payment Cards
    const sampleCards: PaymentCard[] = [
      {
        id: 'card_001',
        userId: 'user_001',
        cardType: 'visa',
        cardHolderName: 'John Doe',
        cardNumber: '**** **** **** 1234', // Masked for security
        expiryMonth: '12',
        expiryYear: '2026',
        isDefault: true,
        nickname: 'Primary Visa',
        addedAt: '2024-01-20T14:30:00Z',
      },
      {
        id: 'card_002',
        userId: 'user_001',
        cardType: 'mastercard',
        cardHolderName: 'John Doe',
        cardNumber: '**** **** **** 5678',
        expiryMonth: '09',
        expiryYear: '2025',
        isDefault: false,
        nickname: 'Backup Card',
        addedAt: '2024-02-10T09:15:00Z',
      },
    ];
    this.paymentCards.set('user_001', sampleCards);

    // Sample Bank Account
    const sampleBankAccounts: BankAccount[] = [
      {
        id: 'bank_001',
        userId: 'user_001',
        bankName: 'Standard Bank',
        accountHolderName: 'John Doe',
        accountNumber: '****1234', // Masked for security
        branchCode: '051001',
        accountType: 'checking',
        isDefault: true,
        isVerified: true,
        addedAt: '2024-01-25T11:20:00Z',
      },
    ];
    this.bankAccounts.set('user_001', sampleBankAccounts);

    // Sample Loyalty Points
    const sampleLoyalty: LoyaltyPoints = {
      id: 'loyalty_001',
      userId: 'user_001',
      currentPoints: 1250,
      totalEarnedPoints: 2850,
      totalRedeemedPoints: 1600,
      tierLevel: 'silver',
      tierProgress: 62, // 62% to gold
      pointsToNextTier: 750,
      lastUpdated: new Date().toISOString(),
    };
    this.loyaltyPoints.set('user_001', sampleLoyalty);

    // Sample Purchase History
    const samplePurchases: PurchaseHistory[] = [
      {
        id: 'order_001',
        userId: 'user_001',
        orderNumber: 'FC2024110001',
        items: [
          {
            id: 'item_001',
            name: 'Cappuccino',
            description: 'Large cappuccino with extra foam',
            price: 52.99,
            quantity: 2,
            category: 'drinks',
          },
          {
            id: 'item_002',
            name: 'Avocado Toast',
            description: 'Sourdough with fresh avocado',
            price: 134.99,
            quantity: 1,
            category: 'meals',
          },
        ],
        subtotal: 240.97,
        tax: 36.15,
        discount: 24.10,
        total: 253.02,
        paymentMethod: 'Visa **** 1234',
        paymentStatus: 'completed',
        orderStatus: 'delivered',
        pointsEarned: 25,
        pointsRedeemed: 0,
        orderDate: '2024-11-10T08:30:00Z',
        deliveryAddress: sampleAddresses[0],
      },
      {
        id: 'order_002',
        userId: 'user_001',
        orderNumber: 'FC2024110002',
        items: [
          {
            id: 'item_003',
            name: 'Fresh Cafe Club Sandwich',
            description: 'Triple-decker with turkey and bacon',
            price: 194.99,
            quantity: 1,
            category: 'meals',
          },
        ],
        subtotal: 194.99,
        tax: 29.25,
        discount: 0,
        total: 224.24,
        paymentMethod: 'Standard Bank ****1234',
        paymentStatus: 'completed',
        orderStatus: 'delivered',
        pointsEarned: 22,
        pointsRedeemed: 100,
        orderDate: '2024-11-09T12:15:00Z',
      },
    ];
    this.purchaseHistory.set('user_001', samplePurchases);

    // Sample User Preferences
    const samplePreferences: UserPreferences = {
      id: 'pref_001',
      userId: 'user_001',
      notifications: {
        orderUpdates: true,
        promotions: true,
        loyaltyRewards: true,
        newsletter: false,
      },
      dietary: {
        vegetarian: false,
        vegan: false,
        glutenFree: false,
        dairyFree: false,
        nutAllergy: true,
      },
      favoriteItems: ['meal-3', 'drink-2', 'snack-2'], // Avocado Toast, Cappuccino, Dark Chocolate
      preferredPaymentMethod: 'card_001',
      preferredDeliveryAddress: 'addr_001',
    };
    this.userPreferences.set('user_001', samplePreferences);

    // Sample User Coupons
    const sampleCoupons: UserCoupons[] = [
      {
        id: 'coupon_001',
        userId: 'user_001',
        couponCode: 'WELCOME20',
        title: '20% Off Next Order',
        description: 'Welcome bonus - 20% off your next purchase',
        discountType: 'percentage',
        discountValue: 20,
        minimumAmount: 100,
        expiryDate: '2024-12-31T23:59:59Z',
        isUsed: false,
        category: 'welcome',
      },
      {
        id: 'coupon_002',
        userId: 'user_001',
        couponCode: 'LOYALTY50',
        title: 'R50 Off Orders Over R200',
        description: 'Loyalty reward coupon',
        discountType: 'fixed',
        discountValue: 50,
        minimumAmount: 200,
        expiryDate: '2024-11-30T23:59:59Z',
        isUsed: true,
        usedAt: '2024-11-09T12:15:00Z',
        category: 'loyalty',
      },
    ];
    this.userCoupons.set('user_001', sampleCoupons);
  }

  // User Profile Methods
  getUserProfile(userId: string): UserProfile | null {
    return this.users.get(userId) || null;
  }

  updateUserProfile(userId: string, updates: Partial<UserProfile>): boolean {
    const user = this.users.get(userId);
    if (user) {
      this.users.set(userId, { ...user, ...updates });
      return true;
    }
    return false;
  }

  createUserProfile(profile: UserProfile): boolean {
    if (!this.users.has(profile.id)) {
      this.users.set(profile.id, profile);
      return true;
    }
    return false;
  }

  // Address Methods
  getUserAddresses(userId: string): Address[] {
    return this.addresses.get(userId) || [];
  }

  addUserAddress(address: Address): boolean {
    const userAddresses = this.addresses.get(address.userId) || [];
    userAddresses.push(address);
    this.addresses.set(address.userId, userAddresses);
    return true;
  }

  updateUserAddress(userId: string, addressId: string, updates: Partial<Address>): boolean {
    const userAddresses = this.addresses.get(userId);
    if (userAddresses) {
      const index = userAddresses.findIndex(addr => addr.id === addressId);
      if (index !== -1) {
        userAddresses[index] = { ...userAddresses[index], ...updates };
        return true;
      }
    }
    return false;
  }

  // Payment Card Methods
  getUserPaymentCards(userId: string): PaymentCard[] {
    return this.paymentCards.get(userId) || [];
  }

  addPaymentCard(card: PaymentCard): boolean {
    const userCards = this.paymentCards.get(card.userId) || [];
    userCards.push(card);
    this.paymentCards.set(card.userId, userCards);
    return true;
  }

  removePaymentCard(userId: string, cardId: string): boolean {
    const userCards = this.paymentCards.get(userId);
    if (userCards) {
      const filteredCards = userCards.filter(card => card.id !== cardId);
      this.paymentCards.set(userId, filteredCards);
      return true;
    }
    return false;
  }

  // Bank Account Methods
  getUserBankAccounts(userId: string): BankAccount[] {
    return this.bankAccounts.get(userId) || [];
  }

  addBankAccount(account: BankAccount): boolean {
    const userAccounts = this.bankAccounts.get(account.userId) || [];
    userAccounts.push(account);
    this.bankAccounts.set(account.userId, userAccounts);
    return true;
  }

  // Loyalty Points Methods
  getUserLoyaltyPoints(userId: string): LoyaltyPoints | null {
    return this.loyaltyPoints.get(userId) || null;
  }

  updateLoyaltyPoints(userId: string, pointsChange: number, type: 'earned' | 'redeemed'): boolean {
    const loyalty = this.loyaltyPoints.get(userId);
    if (loyalty) {
      if (type === 'earned') {
        loyalty.currentPoints += pointsChange;
        loyalty.totalEarnedPoints += pointsChange;
      } else {
        loyalty.currentPoints -= pointsChange;
        loyalty.totalRedeemedPoints += pointsChange;
      }
      
      // Update tier level based on total earned points
      this.updateTierLevel(loyalty);
      loyalty.lastUpdated = new Date().toISOString();
      
      this.loyaltyPoints.set(userId, loyalty);
      return true;
    }
    return false;
  }

  private updateTierLevel(loyalty: LoyaltyPoints): void {
    const totalEarned = loyalty.totalEarnedPoints;
    
    if (totalEarned >= 5000) {
      loyalty.tierLevel = 'platinum';
      loyalty.tierProgress = 100;
      loyalty.pointsToNextTier = 0;
    } else if (totalEarned >= 3000) {
      loyalty.tierLevel = 'gold';
      loyalty.tierProgress = Math.round(((totalEarned - 3000) / 2000) * 100);
      loyalty.pointsToNextTier = 5000 - totalEarned;
    } else if (totalEarned >= 1500) {
      loyalty.tierLevel = 'silver';
      loyalty.tierProgress = Math.round(((totalEarned - 1500) / 1500) * 100);
      loyalty.pointsToNextTier = 3000 - totalEarned;
    } else {
      loyalty.tierLevel = 'bronze';
      loyalty.tierProgress = Math.round((totalEarned / 1500) * 100);
      loyalty.pointsToNextTier = 1500 - totalEarned;
    }
  }

  // Purchase History Methods
  getUserPurchaseHistory(userId: string): PurchaseHistory[] {
    return this.purchaseHistory.get(userId) || [];
  }

  addPurchase(purchase: PurchaseHistory): boolean {
    const userPurchases = this.purchaseHistory.get(purchase.userId) || [];
    userPurchases.unshift(purchase); // Add to beginning for recent-first order
    this.purchaseHistory.set(purchase.userId, userPurchases);
    
    // Update loyalty points based on purchase
    if (purchase.pointsEarned > 0) {
      this.updateLoyaltyPoints(purchase.userId, purchase.pointsEarned, 'earned');
    }
    if (purchase.pointsRedeemed > 0) {
      this.updateLoyaltyPoints(purchase.userId, purchase.pointsRedeemed, 'redeemed');
    }
    
    return true;
  }

  // User Preferences Methods
  getUserPreferences(userId: string): UserPreferences | null {
    return this.userPreferences.get(userId) || null;
  }

  updateUserPreferences(userId: string, updates: Partial<UserPreferences>): boolean {
    const prefs = this.userPreferences.get(userId);
    if (prefs) {
      this.userPreferences.set(userId, { ...prefs, ...updates });
      return true;
    }
    return false;
  }

  // User Coupons Methods
  getUserCoupons(userId: string): UserCoupons[] {
    return this.userCoupons.get(userId) || [];
  }

  addUserCoupon(coupon: UserCoupons): boolean {
    const userCoupons = this.userCoupons.get(coupon.userId) || [];
    userCoupons.push(coupon);
    this.userCoupons.set(coupon.userId, userCoupons);
    return true;
  }

  useCoupon(userId: string, couponId: string): boolean {
    const userCoupons = this.userCoupons.get(userId);
    if (userCoupons) {
      const coupon = userCoupons.find(c => c.id === couponId && !c.isUsed);
      if (coupon) {
        coupon.isUsed = true;
        coupon.usedAt = new Date().toISOString();
        return true;
      }
    }
    return false;
  }

  // Analytics Methods
  getUserSpendingAnalytics(userId: string): {
    totalSpent: number;
    averageOrderValue: number;
    orderCount: number;
    favoriteCategory: string;
    monthlySpending: { [key: string]: number };
  } {
    const purchases = this.getUserPurchaseHistory(userId);
    const totalSpent = purchases.reduce((sum, p) => sum + p.total, 0);
    const orderCount = purchases.length;
    const averageOrderValue = orderCount > 0 ? totalSpent / orderCount : 0;
    
    // Calculate favorite category
    const categorySpending: { [key: string]: number } = {};
    purchases.forEach(purchase => {
      purchase.items.forEach(item => {
        if (!categorySpending[item.category]) {
          categorySpending[item.category] = 0;
        }
        categorySpending[item.category] += item.price * item.quantity;
      });
    });
    
    const favoriteCategory = Object.keys(categorySpending).reduce((a, b) => 
      categorySpending[a] > categorySpending[b] ? a : b, ''
    );
    
    // Calculate monthly spending
    const monthlySpending: { [key: string]: number } = {};
    purchases.forEach(purchase => {
      const month = new Date(purchase.orderDate).toISOString().substring(0, 7); // YYYY-MM
      if (!monthlySpending[month]) {
        monthlySpending[month] = 0;
      }
      monthlySpending[month] += purchase.total;
    });
    
    return {
      totalSpent,
      averageOrderValue,
      orderCount,
      favoriteCategory,
      monthlySpending,
    };
  }
}

// Export singleton instance
export const database = FreshCafeDatabase.getInstance();

// Export interfaces for use in other components
export type {
  UserProfile,
  Address,
  PaymentCard,
  BankAccount,
  LoyaltyPoints,
  PurchaseHistory,
  PurchaseItem,
  UserPreferences,
  UserCoupons,
};

// React Hook for using the database
export function useDatabase() {
  const [isLoaded, setIsLoaded] = useState(false);
  
  useEffect(() => {
    // Simulate database initialization
    setTimeout(() => {
      setIsLoaded(true);
    }, 500);
  }, []);
  
  return {
    database,
    isLoaded,
    // Convenience methods
    getUser: (userId: string) => database.getUserProfile(userId),
    getUserCards: (userId: string) => database.getUserPaymentCards(userId),
    getUserBanks: (userId: string) => database.getUserBankAccounts(userId),
    getUserLoyalty: (userId: string) => database.getUserLoyaltyPoints(userId),
    getUserHistory: (userId: string) => database.getUserPurchaseHistory(userId),
    getUserPrefs: (userId: string) => database.getUserPreferences(userId),
    getUserCoupons: (userId: string) => database.getUserCoupons(userId),
    getAnalytics: (userId: string) => database.getUserSpendingAnalytics(userId),
  };
}
