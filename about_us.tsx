import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, ScrollView, TouchableOpacity, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';

interface AboutUsProps {
  onBack?: () => void;
}

export default function AboutUs({ onBack }: AboutUsProps) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#FF8C00" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About Us</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Logo Section */}
        <View style={styles.logoSection}>
          <View style={styles.logoContainer}>
            <Image 
              source={require('./assets/logo.jpg')} 
              style={styles.aboutLogo}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.brandName}>Fresh Café</Text>
          <Text style={styles.tagline}>Your Digital Dining Experience</Text>
        </View>

        {/* Main Purpose Section */}
        <View style={styles.purposeSection}>
          <Text style={styles.sectionTitle}>Our Purpose</Text>
          <Text style={styles.purposeText}>
            The purpose of the Fresh Café mobile application is to enhance customer convenience, 
            improve operational efficiency, and strengthen customer loyalty through a seamless 
            digital ordering experience. The app serves as a complete platform where students 
            and staff of the institution can browse, order, and pay for meals from the Fresh 
            Café menu without waiting in physical queues.
          </Text>
        </View>

        {/* Key Features Section */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Key Features</Text>
          
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Text style={styles.featureEmoji}>📱</Text>
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Digital Ordering</Text>
              <Text style={styles.featureDescription}>
                Browse our complete menu and place orders directly from your mobile device
              </Text>
            </View>
          </View>

          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Text style={styles.featureEmoji}>⚡</Text>
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Skip the Queue</Text>
              <Text style={styles.featureDescription}>
                Avoid waiting in physical lines by ordering ahead through the app
              </Text>
            </View>
          </View>

          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Text style={styles.featureEmoji}>💳</Text>
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Seamless Payment</Text>
              <Text style={styles.featureDescription}>
                Secure and convenient payment options integrated within the app
              </Text>
            </View>
          </View>

          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Text style={styles.featureEmoji}>🎯</Text>
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Loyalty Rewards</Text>
              <Text style={styles.featureDescription}>
                Earn points with every purchase and enjoy exclusive member discounts
              </Text>
            </View>
          </View>
        </View>

        {/* Target Audience Section */}
        <View style={styles.audienceSection}>
          <Text style={styles.sectionTitle}>Who We Serve</Text>
          <View style={styles.audienceGrid}>
            <View style={styles.audienceCard}>
              <Text style={styles.audienceIcon}>🎓</Text>
              <Text style={styles.audienceTitle}>Students</Text>
              <Text style={styles.audienceDescription}>
                Quick and convenient meal ordering between classes
              </Text>
            </View>
            <View style={styles.audienceCard}>
              <Text style={styles.audienceIcon}>👩‍🏫</Text>
              <Text style={styles.audienceTitle}>Faculty & Staff</Text>
              <Text style={styles.audienceDescription}>
                Efficient dining solutions for busy academic professionals
              </Text>
            </View>
          </View>
        </View>

        {/* Mission Statement */}
        <View style={styles.missionSection}>
          <Text style={styles.sectionTitle}>Our Mission</Text>
          <Text style={styles.missionText}>
            To revolutionize the campus dining experience by providing a user-friendly, 
            efficient, and innovative mobile platform that connects our community with 
            fresh, quality meals while saving time and enhancing convenience.
          </Text>
        </View>

        {/* Benefits Section */}
        <View style={styles.benefitsSection}>
          <Text style={styles.sectionTitle}>Benefits</Text>
          
          <View style={styles.benefitItem}>
            <Text style={styles.benefitBullet}>•</Text>
            <Text style={styles.benefitText}>Enhanced customer convenience and satisfaction</Text>
          </View>
          
          <View style={styles.benefitItem}>
            <Text style={styles.benefitBullet}>•</Text>
            <Text style={styles.benefitText}>Improved operational efficiency for Fresh Café</Text>
          </View>
          
          <View style={styles.benefitItem}>
            <Text style={styles.benefitBullet}>•</Text>
            <Text style={styles.benefitText}>Reduced waiting times and physical queues</Text>
          </View>
          
          <View style={styles.benefitItem}>
            <Text style={styles.benefitBullet}>•</Text>
            <Text style={styles.benefitText}>Strengthened customer loyalty through rewards</Text>
          </View>
          
          <View style={styles.benefitItem}>
            <Text style={styles.benefitBullet}>•</Text>
            <Text style={styles.benefitText}>Seamless integration with academic life</Text>
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.contactSection}>
          <Text style={styles.sectionTitle}>Get in Touch</Text>
          <View style={styles.contactInfo}>
            <Text style={styles.contactItem}>📍 Located on Campus</Text>
            <Text style={styles.contactItem}>📧 freshcafe@institution.edu</Text>
            <Text style={styles.contactItem}>📞 +27 11 123 2233</Text>
            <Text style={styles.contactItem}>🕒 Mon-Fri: 7:00 AM - 6:00 PM</Text>
          </View>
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
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 30,
    paddingVertical: 20,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  aboutLogo: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  brandName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF8C00',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: '#666',
    fontStyle: 'italic',
  },
  purposeSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  purposeText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#555',
    textAlign: 'justify',
  },
  featuresSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  featureIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFF3E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  featureEmoji: {
    fontSize: 24,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  audienceSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  audienceGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  audienceCard: {
    flex: 1,
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  audienceIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  audienceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF8C00',
    marginBottom: 8,
    textAlign: 'center',
  },
  audienceDescription: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    lineHeight: 16,
  },
  missionSection: {
    backgroundColor: '#4CAF50',
    borderRadius: 15,
    padding: 25,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  missionText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#FFFFFF',
    textAlign: 'justify',
    fontStyle: 'italic',
  },
  benefitsSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  benefitBullet: {
    fontSize: 18,
    color: '#FF8C00',
    fontWeight: 'bold',
    marginRight: 10,
    marginTop: 2,
  },
  benefitText: {
    fontSize: 16,
    color: '#555',
    lineHeight: 22,
    flex: 1,
  },
  contactSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  contactInfo: {
    alignItems: 'flex-start',
  },
  contactItem: {
    fontSize: 16,
    color: '#555',
    marginBottom: 10,
    lineHeight: 22,
  },
});
