import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView, Image, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { useState } from 'react';
import Cart from './cart';
import Checkout from './checkout';
import Profile from './profile';
import Social from './Social';
import Rate from './Rate';
import AboutUs from './about_us';
import Contact from './contact';
import Specials from './specials';
import Meal from './meal';
import Snacks from './snacks';
import Drinks from './drinks';
import Search from './search';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [currentScreen, setCurrentScreen] = useState('home'); // 'home', 'cart', 'checkout', 'profile', 'social', 'rate', 'about', 'contact', 'specials', 'meal', 'snacks', 'drinks', or 'search'
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // Cart state shared between cart and checkout
  const [cartItems, setCartItems] = useState([
    { id: '1', name: 'Grilled Chicken Sandwich', price: 194.99, quantity: 2, category: 'meals' },
    { id: '2', name: 'Caesar Salad', price: 149.99, quantity: 1, category: 'meals' },
    { id: '3', name: 'Fresh Coffee', price: 67.50, quantity: 1, category: 'drinks' },
  ]);
  
  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMenuItemPress = (item: string) => {
    console.log(`${item} pressed`);
    setIsMenuOpen(false);
    
    if (item === 'User Profile') {
      setCurrentScreen('profile');
    } else if (item === 'Login') {
      // This will be handled in the profile component
      setCurrentScreen('profile');
    } else if (item === 'Social Media') {
      setCurrentScreen('social');
    } else if (item === 'Rate Us') {
      setCurrentScreen('rate');
    } else if (item === 'About') {
      setCurrentScreen('about');
    } else if (item === 'Contact') {
      setCurrentScreen('contact');
    }
  };

  const handleCartPress = () => {
    setCurrentScreen('cart');
    setIsMenuOpen(false); // Close menu if open
  };

  const handleCheckoutPress = () => {
    setCurrentScreen('checkout');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
  };

  const handleSpecialsPress = () => {
    setCurrentScreen('specials');
  };

  const handleMealPress = () => {
    setCurrentScreen('meal');
  };

  const handleSnacksPress = () => {
    setCurrentScreen('snacks');
  };

  const handleDrinksPress = () => {
    setCurrentScreen('drinks');
  };

  const handleSearchPress = () => {
    setCurrentScreen('search');
  };

  // If cart screen is active, show cart component
  if (currentScreen === 'cart') {
    return <Cart onBack={handleBackToHome} onCheckout={handleCheckoutPress} loyaltyPoints={1250} isLoggedIn={isLoggedIn} />;
  }

  // If checkout screen is active, show checkout component
  if (currentScreen === 'checkout') {
    return <Checkout onBack={handleBackToHome} cartItems={cartItems} cartTotal={cartTotal} />;
  }

  // If profile screen is active, show profile component
  if (currentScreen === 'profile') {
    return <Profile onBack={handleBackToHome} />;
  }

  // If social screen is active, show social component
  if (currentScreen === 'social') {
    return <Social onBack={handleBackToHome} />;
  }

  // If rate screen is active, show rate component
  if (currentScreen === 'rate') {
    return <Rate onBack={handleBackToHome} />;
  }

  // If about screen is active, show about us component
  if (currentScreen === 'about') {
    return <AboutUs onBack={handleBackToHome} />;
  }

  // If contact screen is active, show contact component
  if (currentScreen === 'contact') {
    return <Contact onBack={handleBackToHome} />;
  }

  // If specials screen is active, show specials component
  if (currentScreen === 'specials') {
    return <Specials onBack={handleBackToHome} />;
  }

  // If meal screen is active, show meal component
  if (currentScreen === 'meal') {
    return <Meal onBack={handleBackToHome} />;
  }

  // If snacks screen is active, show snacks component
  if (currentScreen === 'snacks') {
    return <Snacks onBack={handleBackToHome} />;
  }

  // If drinks screen is active, show drinks component
  if (currentScreen === 'drinks') {
    return <Drinks onBack={handleBackToHome} />;
  }

  // If search screen is active, show search component
  if (currentScreen === 'search') {
    return <Search onBack={handleBackToHome} initialSearchText={searchText} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#FF8C00" />
      
      {/* Orange Header Bar with Logo and Menu */}
      <View style={styles.headerBar}>
        <Image 
          source={require('./assets/logo.jpg')} 
          style={styles.logo}
          resizeMode="contain"
        />
        
        {/* Right Side Icons Container */}
        <View style={styles.rightIconsContainer}>
          {/* Cart Icon */}
          <TouchableOpacity style={styles.cartButton} onPress={handleCartPress}>
            <Image 
              source={require('./assets/Cart.png')} 
              style={styles.cartIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          
          {/* Menu Button */}
          <TouchableOpacity style={styles.menuButton} onPress={toggleMenu}>
            <View style={styles.menuIcon}>
              <View style={styles.menuLine} />
              <View style={styles.menuLine} />
              <View style={styles.menuLine} />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Dropdown Menu */}
      {isMenuOpen && (
        <View style={styles.dropdownMenu}>
          <TouchableOpacity 
            style={styles.menuItem} 
            onPress={() => handleMenuItemPress('Home')}
          >
            <Text style={styles.menuItemText}>Home</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.menuItem} 
            onPress={() => handleMenuItemPress('User Profile')}
          >
            <Text style={styles.menuItemText}>User Profile</Text>
          </TouchableOpacity>

          {/* Show Login option if user is not logged in */}
          {!isLoggedIn && (
            <TouchableOpacity 
              style={styles.menuItem} 
              onPress={() => handleMenuItemPress('Login')}
            >
              <Text style={styles.menuItemText}>Login / Sign Up</Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity 
            style={styles.menuItem} 
            onPress={() => handleMenuItemPress('Social Media')}
          >
            <Text style={styles.menuItemText}>Social Media</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.menuItem} 
            onPress={() => handleMenuItemPress('Rate Us')}
          >
            <Text style={styles.menuItemText}>Rate Us</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.menuItem} 
            onPress={() => handleMenuItemPress('About')}
          >
            <Text style={styles.menuItemText}>About</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.menuItem} 
            onPress={() => handleMenuItemPress('Contact')}
          >
            <Text style={styles.menuItemText}>Contact</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search for coffee, pastries, or more..."
          placeholderTextColor="#999"
          value={searchText}
          onChangeText={setSearchText}
          clearButtonMode="while-editing"
          onFocus={handleSearchPress}
          onSubmitEditing={handleSearchPress}
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSearchPress}>
          <Text style={styles.searchButtonText}>🔍</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content Area */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        
        {/* Menu Sections */}
        <View style={styles.sectionsContainer}>
          {/* Daily Specials */}
          <TouchableOpacity style={styles.sectionCard} onPress={handleSpecialsPress}>
            <Text style={styles.sectionIcon}>⭐</Text>
            <Text style={styles.sectionTitle}>Daily Specials</Text>
            <Text style={styles.sectionDescription}>Today's featured items and limited offers</Text>
          </TouchableOpacity>

          {/* Meals */}
          <TouchableOpacity style={styles.sectionCard} onPress={handleMealPress}>
            <Text style={styles.sectionIcon}>🍽️</Text>
            <Text style={styles.sectionTitle}>Meals</Text>
            <Text style={styles.sectionDescription}>Hearty breakfast & lunch options</Text>
          </TouchableOpacity>

          {/* Snacks */}
          <TouchableOpacity style={styles.sectionCard} onPress={handleSnacksPress}>
            <Text style={styles.sectionIcon}>🥐</Text>
            <Text style={styles.sectionTitle}>Snacks</Text>
            <Text style={styles.sectionDescription}>Fresh pastries & light bites</Text>
          </TouchableOpacity>

          {/* Drinks */}
          <TouchableOpacity style={styles.sectionCard} onPress={handleDrinksPress}>
            <Text style={styles.sectionIcon}>☕</Text>
            <Text style={styles.sectionTitle}>Drinks</Text>
            <Text style={styles.sectionDescription}>Coffee, tea & refreshments</Text>
          </TouchableOpacity>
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
  headerBar: {
    backgroundColor: '#FF8C00',
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 0,
    paddingRight: 15,
    marginLeft: 0,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  logo: {
    height: 60,
    width: 120,
    marginLeft: 0,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 30,
  },
  welcomeSection: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitleText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  menuButton: {
    padding: 10,
  },
  rightIconsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartButton: {
    padding: 8,
    marginRight: 5,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartIcon: {
    width: 28,
    height: 28,
  },
  menuIcon: {
    width: 24,
    height: 18,
    justifyContent: 'space-between',
  },
  menuLine: {
    height: 3,
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
  dropdownMenu: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 1000,
  },
  menuItem: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  menuItemText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginVertical: 10,
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
    color: '#333',
    paddingHorizontal: 10,
  },
  searchButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FF8C00',
    borderRadius: 20,
  },
  searchButtonText: {
    fontSize: 18,
  },
  sectionsContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
    alignItems: 'center',
  },
  sectionIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
    textAlign: 'center',
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
});
