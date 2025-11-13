import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, ScrollView, TouchableOpacity, Image, TextInput, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';

interface ProfileProps {
  onBack?: () => void;
}

interface UserInfo {
  name: string;
  email: string;
  phone: string;
  memberSince: string;
  loyaltyPoints: number;
  profileImage?: string;
}

interface Coupon {
  id: string;
  title: string;
  description: string;
  discount: string;
  expiryDate: string;
  code: string;
  isUsed: boolean;
}

export default function Profile({ onBack }: ProfileProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [isSignupMode, setIsSignupMode] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [resetEmail, setResetEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  // Sample user data (in real app, this would come from authentication service)
  const [userInfo] = useState<UserInfo>({
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+27 82 456 7890',
    memberSince: 'January 2023',
    loyaltyPoints: 1250,
  });

  // Sample discount coupons
  const [coupons] = useState<Coupon[]>([
    {
      id: '1',
      title: 'Welcome Bonus',
      description: '15% off your next order',
      discount: '15% OFF',
      expiryDate: '2025-12-31',
      code: 'WELCOME15',
      isUsed: false,
    },
    {
      id: '2',
      title: 'Student Special',
      description: 'R75 off orders over R375',
      discount: 'R75 OFF',
      expiryDate: '2025-11-30',
      code: 'STUDENT5',
      isUsed: false,
    },
    {
      id: '3',
      title: 'Loyalty Reward',
      description: '20% off coffee drinks',
      discount: '20% OFF',
      expiryDate: '2025-12-15',
      code: 'LOYAL20',
      isUsed: true,
    },
    {
      id: '4',
      title: 'Weekend Special',
      description: 'Buy 2 Get 1 Free pastries',
      discount: 'B2G1',
      expiryDate: '2025-11-25',
      code: 'WEEKEND',
      isUsed: false,
    },
  ]);

  const handleLogin = () => {
    if (email && password) {
      setIsLoggedIn(true);
      setShowLogin(false);
      resetForm();
      Alert.alert('Success', 'Successfully logged in!');
    } else {
      Alert.alert('Error', 'Please enter both email and password');
    }
  };

  const handleSignup = () => {
    if (fullName && email && password && confirmPassword && phone) {
      if (password !== confirmPassword) {
        Alert.alert('Error', 'Passwords do not match');
        return;
      }
      if (password.length < 6) {
        Alert.alert('Error', 'Password must be at least 6 characters long');
        return;
      }
      setIsLoggedIn(true);
      setShowLogin(false);
      resetForm();
      Alert.alert('Success', 'Account created successfully! You are now logged in.');
    } else {
      Alert.alert('Error', 'Please fill in all fields');
    }
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setFullName('');
    setPhone('');
    setIsSignupMode(false);
  };

  const toggleAuthMode = () => {
    setIsSignupMode(!isSignupMode);
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setFullName('');
    setPhone('');
  };

  const handleForgotPassword = () => {
    if (resetEmail && newPassword && confirmNewPassword) {
      if (newPassword !== confirmNewPassword) {
        Alert.alert('Error', 'New passwords do not match');
        return;
      }
      if (newPassword.length < 6) {
        Alert.alert('Error', 'Password must be at least 6 characters long');
        return;
      }
      // In a real app, this would send a password reset request to the server
      Alert.alert(
        'Password Reset Successful', 
        'Your password has been reset successfully. You can now login with your new password.',
        [
          {
            text: 'OK',
            onPress: () => {
              setShowForgotPassword(false);
              resetForgotPasswordForm();
              setShowLogin(true); // Return to login form
            }
          }
        ]
      );
    } else {
      Alert.alert('Error', 'Please fill in all fields');
    }
  };

  const resetForgotPasswordForm = () => {
    setResetEmail('');
    setNewPassword('');
    setConfirmNewPassword('');
  };

  const showForgotPasswordForm = () => {
    setShowLogin(false);
    setShowForgotPassword(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    Alert.alert('Logged Out', 'You have been successfully logged out');
  };

  const handleCouponPress = (coupon: Coupon) => {
    if (!coupon.isUsed) {
      Alert.alert(
        'Coupon Code',
        `Use code "${coupon.code}" at checkout\n\n${coupon.description}`,
        [{ text: 'Copy Code', onPress: () => {} }, { text: 'OK' }]
      );
    }
  };

  // Forgot Password Form Component
  const ForgotPasswordForm = () => (
    <View style={styles.loginContainer}>
      <View style={styles.loginForm}>
        <Text style={styles.loginTitle}>Reset Your Password</Text>
        <Text style={styles.forgotPasswordSubtitle}>
          Enter your email and create a new password
        </Text>
        
        <TextInput
          style={styles.input}
          placeholder="Email Address"
          placeholderTextColor="#999"
          value={resetEmail}
          onChangeText={setResetEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        
        <TextInput
          style={styles.input}
          placeholder="New Password"
          placeholderTextColor="#999"
          value={newPassword}
          onChangeText={setNewPassword}
          secureTextEntry
        />
        
        <TextInput
          style={styles.input}
          placeholder="Confirm New Password"
          placeholderTextColor="#999"
          value={confirmNewPassword}
          onChangeText={setConfirmNewPassword}
          secureTextEntry
        />
        
        <TouchableOpacity style={styles.loginButton} onPress={handleForgotPassword}>
          <Text style={styles.loginButtonText}>Reset Password</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.cancelButton} onPress={() => {
          setShowForgotPassword(false);
          resetForgotPasswordForm();
        }}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        
        <View style={styles.toggleContainer}>
          <Text style={styles.toggleText}>Remember your password?</Text>
          <TouchableOpacity onPress={() => {
            setShowForgotPassword(false);
            resetForgotPasswordForm();
            setShowLogin(true);
          }}>
            <Text style={styles.toggleLink}>Back to Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  // Login/Signup Form Component
  const AuthForm = () => (
    <View style={styles.loginContainer}>
      <View style={styles.loginForm}>
        <Text style={styles.loginTitle}>
          {isSignupMode ? 'Create Your Account' : 'Login to Your Account'}
        </Text>
        
        {/* Signup Fields */}
        {isSignupMode && (
          <TextInput
            style={styles.input}
            placeholder="Full Name"
            placeholderTextColor="#999"
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
          />
        )}
        
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* Phone Field for Signup */}
        {isSignupMode && (
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            placeholderTextColor="#999"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        )}
        
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#999"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {/* Confirm Password for Signup */}
        {isSignupMode && (
          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            placeholderTextColor="#999"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />
        )}
        
        <TouchableOpacity 
          style={styles.loginButton} 
          onPress={isSignupMode ? handleSignup : handleLogin}
        >
          <Text style={styles.loginButtonText}>
            {isSignupMode ? 'Sign Up' : 'Login'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.cancelButton} onPress={() => {
          setShowLogin(false);
          resetForm();
        }}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>

        {/* Toggle between Login and Signup */}
        <View style={styles.toggleContainer}>
          <Text style={styles.toggleText}>
            {isSignupMode ? 'Already have an account?' : "Don't have an account?"}
          </Text>
          <TouchableOpacity onPress={toggleAuthMode}>
            <Text style={styles.toggleLink}>
              {isSignupMode ? 'Login here' : 'Sign up'}
            </Text>
          </TouchableOpacity>
        </View>
        
        {/* Forgot Password - Only show in login mode */}
        {!isSignupMode && (
          <TouchableOpacity style={styles.forgotPassword} onPress={showForgotPasswordForm}>
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#FF8C00" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={styles.placeholder} />
      </View>

      {showLogin && <AuthForm />}
      {showForgotPassword && <ForgotPasswordForm />}

      <ScrollView style={styles.content}>
        {/* User Information Section */}
        {isLoggedIn ? (
          <View style={styles.userInfoSection}>
            <View style={styles.profileHeader}>
              <View style={styles.profileImageContainer}>
                <Text style={styles.profileInitials}>
                  {userInfo.name.split(' ').map(n => n[0]).join('')}
                </Text>
              </View>
              <View style={styles.userDetails}>
                <Text style={styles.userName}>{userInfo.name}</Text>
                <Text style={styles.userEmail}>{userInfo.email}</Text>
                <Text style={styles.memberSince}>Member since {userInfo.memberSince}</Text>
              </View>
            </View>

            {/* Contact Information */}
            <View style={styles.infoCard}>
              <Text style={styles.cardTitle}>Contact Information</Text>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Email:</Text>
                <Text style={styles.infoValue}>{userInfo.email}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Phone:</Text>
                <Text style={styles.infoValue}>{userInfo.phone}</Text>
              </View>
            </View>

            {/* Loyalty Points */}
            <View style={styles.loyaltyCard}>
              <Text style={styles.loyaltyTitle}>Loyalty Points</Text>
              <Text style={styles.loyaltyPoints}>{userInfo.loyaltyPoints}</Text>
              <Text style={styles.loyaltySubtext}>Keep collecting points for rewards!</Text>
            </View>

            {/* Logout Button */}
            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
              <Text style={styles.logoutButtonText}>Logout</Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* Not Logged In View */
          <View style={styles.notLoggedInSection}>
            <View style={styles.loginPrompt}>
              <Text style={styles.loginPromptTitle}>Welcome to Fresh Cafe!</Text>
              <Text style={styles.loginPromptText}>
                Login to access your profile, view order history, and manage your discount coupons.
              </Text>
              <TouchableOpacity style={styles.promptLoginButton} onPress={() => setShowLogin(true)}>
                <Text style={styles.promptLoginButtonText}>Login / Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Discount Coupons Section - Always visible */}
        <View style={styles.couponsSection}>
          <Text style={styles.sectionTitle}>
            {isLoggedIn ? 'Your Discount Coupons' : 'Available Coupons'}
          </Text>
          
          {!isLoggedIn && (
            <Text style={styles.couponNote}>
              Login to save and manage your coupons
            </Text>
          )}

          {coupons.map((coupon) => (
            <TouchableOpacity
              key={coupon.id}
              style={[
                styles.couponCard,
                coupon.isUsed && styles.usedCouponCard
              ]}
              onPress={() => handleCouponPress(coupon)}
              disabled={coupon.isUsed}
            >
              <View style={styles.couponHeader}>
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>{coupon.discount}</Text>
                </View>
                <View style={styles.couponInfo}>
                  <Text style={styles.couponTitle}>{coupon.title}</Text>
                  <Text style={styles.couponDescription}>{coupon.description}</Text>
                </View>
              </View>
              
              <View style={styles.couponFooter}>
                <Text style={styles.couponCode}>Code: {coupon.code}</Text>
                <Text style={[
                  styles.expiryDate,
                  coupon.isUsed && styles.usedText
                ]}>
                  {coupon.isUsed ? 'Used' : `Expires: ${coupon.expiryDate}`}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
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
  userInfoSection: {
    marginBottom: 30,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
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
  profileImageContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FF8C00',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  profileInitials: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  memberSince: {
    fontSize: 14,
    color: '#999',
  },
  infoCard: {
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
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    color: '#333',
  },
  loyaltyCard: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  loyaltyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  loyaltyPoints: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  loyaltySubtext: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  logoutButton: {
    backgroundColor: '#FF4444',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  notLoggedInSection: {
    marginBottom: 30,
  },
  loginPrompt: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  loginPromptTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  loginPromptText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
  },
  promptLoginButton: {
    backgroundColor: '#FF8C00',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 30,
  },
  promptLoginButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  couponsSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  couponNote: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
    marginBottom: 15,
  },
  couponCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  usedCouponCard: {
    opacity: 0.6,
    borderLeftColor: '#999',
  },
  couponHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  discountBadge: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 15,
  },
  discountText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  couponInfo: {
    flex: 1,
  },
  couponTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  couponDescription: {
    fontSize: 14,
    color: '#666',
  },
  couponFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  couponCode: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF8C00',
  },
  expiryDate: {
    fontSize: 12,
    color: '#999',
  },
  usedText: {
    color: '#FF4444',
    fontWeight: '600',
  },
  loginContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: 20,
  },
  loginForm: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 25,
    width: '100%',
    maxWidth: 350,
  },
  loginTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 25,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
  },
  loginButton: {
    backgroundColor: '#FF8C00',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginBottom: 10,
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginBottom: 15,
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#666',
  },
  forgotPassword: {
    alignItems: 'center',
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#FF8C00',
  },
  forgotPasswordSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 10,
  },
  toggleText: {
    fontSize: 14,
    color: '#666',
    marginRight: 5,
  },
  toggleLink: {
    fontSize: 14,
    color: '#FF8C00',
    fontWeight: '600',
  },
});
