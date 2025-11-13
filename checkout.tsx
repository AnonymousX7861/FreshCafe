import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, TextInput, Modal } from 'react-native';
import { useDatabase, PaymentCard, BankAccount } from './database';

interface CheckoutProps {
  onBack: () => void;
  cartItems: any[];
  cartTotal: number;
}

export default function Checkout({ onBack, cartItems, cartTotal }: CheckoutProps) {
  const { database, getUserCards, getUserBanks, isLoaded } = useDatabase();
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');
  const [paymentType, setPaymentType] = useState<'card' | 'bank' | ''>('');
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [userCards, setUserCards] = useState<PaymentCard[]>([]);
  const [userBanks, setUserBanks] = useState<BankAccount[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // New payment card form
  const [newCard, setNewCard] = useState({
    cardNumber: '',
    cardHolderName: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    cardType: 'visa' as 'visa' | 'mastercard' | 'amex' | 'discovery',
    nickname: '',
  });

  // New bank account form
  const [newBank, setNewBank] = useState({
    bankName: '',
    accountHolderName: '',
    accountNumber: '',
    branchCode: '',
    accountType: 'checking' as 'checking' | 'savings',
  });

  const currentUserId = 'user_001'; // In real app, get from authentication

  useEffect(() => {
    if (isLoaded) {
      const cards = getUserCards(currentUserId);
      const banks = getUserBanks(currentUserId);
      setUserCards(cards);
      setUserBanks(banks);

      // Set default payment method if available
      const defaultCard = cards.find(card => card.isDefault);
      const defaultBank = banks.find(bank => bank.isDefault);
      
      if (defaultCard) {
        setSelectedPaymentMethod(defaultCard.id);
        setPaymentType('card');
      } else if (defaultBank) {
        setSelectedPaymentMethod(defaultBank.id);
        setPaymentType('bank');
      }
    }
  }, [isLoaded]);

  const handleAddCard = () => {
    if (!newCard.cardNumber || !newCard.cardHolderName || !newCard.expiryMonth || !newCard.expiryYear || !newCard.cvv) {
      Alert.alert('Error', 'Please fill in all card details');
      return;
    }

    // Validate card number (basic validation)
    const cardNumberDigits = newCard.cardNumber.replace(/\s/g, '');
    if (cardNumberDigits.length < 13 || cardNumberDigits.length > 19) {
      Alert.alert('Error', 'Please enter a valid card number');
      return;
    }

    // Create new card
    const cardId = `card_${Date.now()}`;
    const maskedCardNumber = `**** **** **** ${cardNumberDigits.slice(-4)}`;
    
    const newCardData: PaymentCard = {
      id: cardId,
      userId: currentUserId,
      cardType: newCard.cardType,
      cardHolderName: newCard.cardHolderName,
      cardNumber: maskedCardNumber,
      expiryMonth: newCard.expiryMonth,
      expiryYear: newCard.expiryYear,
      isDefault: userCards.length === 0, // First card becomes default
      nickname: newCard.nickname || `${newCard.cardType.charAt(0).toUpperCase() + newCard.cardType.slice(1)} Card`,
      addedAt: new Date().toISOString(),
    };

    database.addPaymentCard(newCardData);
    setUserCards([...userCards, newCardData]);
    setSelectedPaymentMethod(cardId);
    setPaymentType('card');
    setShowAddPayment(false);
    
    // Reset form
    setNewCard({
      cardNumber: '',
      cardHolderName: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: '',
      cardType: 'visa',
      nickname: '',
    });

    Alert.alert('Success', 'Payment method added successfully!');
  };

  const handleAddBank = () => {
    if (!newBank.bankName || !newBank.accountHolderName || !newBank.accountNumber || !newBank.branchCode) {
      Alert.alert('Error', 'Please fill in all bank account details');
      return;
    }

    // Validate South African account number (basic validation)
    if (newBank.accountNumber.length < 8 || newBank.accountNumber.length > 11) {
      Alert.alert('Error', 'Please enter a valid account number');
      return;
    }

    // Create new bank account
    const bankId = `bank_${Date.now()}`;
    const maskedAccountNumber = `****${newBank.accountNumber.slice(-4)}`;
    
    const newBankData: BankAccount = {
      id: bankId,
      userId: currentUserId,
      bankName: newBank.bankName,
      accountHolderName: newBank.accountHolderName,
      accountNumber: maskedAccountNumber,
      branchCode: newBank.branchCode,
      accountType: newBank.accountType,
      isDefault: userBanks.length === 0, // First account becomes default
      isVerified: false, // Would need verification in real app
      addedAt: new Date().toISOString(),
    };

    database.addBankAccount(newBankData);
    setUserBanks([...userBanks, newBankData]);
    setSelectedPaymentMethod(bankId);
    setPaymentType('bank');
    setShowAddPayment(false);
    
    // Reset form
    setNewBank({
      bankName: '',
      accountHolderName: '',
      accountNumber: '',
      branchCode: '',
      accountType: 'checking',
    });

    Alert.alert('Success', 'Bank account added successfully!');
  };

  const handleCompleteOrder = () => {
    if (!selectedPaymentMethod) {
      Alert.alert('Error', 'Please select a payment method');
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      
      // Create order in database
      const orderId = `order_${Date.now()}`;
      const orderNumber = `FC${new Date().getFullYear()}${String(Date.now()).slice(-6)}`;
      
      const selectedMethod = paymentType === 'card' 
        ? userCards.find(card => card.id === selectedPaymentMethod)
        : userBanks.find(bank => bank.id === selectedPaymentMethod);
      
      const paymentMethodDisplay = paymentType === 'card'
        ? `${(selectedMethod as PaymentCard)?.cardType} ${(selectedMethod as PaymentCard)?.cardNumber}`
        : `${(selectedMethod as BankAccount)?.bankName} ${(selectedMethod as BankAccount)?.accountNumber}`;

      const newOrder = {
        id: orderId,
        userId: currentUserId,
        orderNumber,
        items: cartItems.map(item => ({
          id: item.id,
          name: item.name,
          description: item.description,
          price: item.price,
          quantity: item.quantity,
          category: item.category,
        })),
        subtotal: cartTotal,
        tax: cartTotal * 0.15, // 15% VAT
        discount: 0,
        total: cartTotal * 1.15,
        paymentMethod: paymentMethodDisplay,
        paymentStatus: 'completed' as const,
        orderStatus: 'confirmed' as const,
        pointsEarned: Math.floor(cartTotal / 10), // 1 point per R10 spent
        pointsRedeemed: 0,
        orderDate: new Date().toISOString(),
      };

      database.addPurchase(newOrder);

      Alert.alert(
        'Order Confirmed!',
        `Your order ${orderNumber} has been placed successfully. You earned ${newOrder.pointsEarned} loyalty points!`,
        [
          {
            text: 'OK',
            onPress: () => onBack(),
          },
        ]
      );
    }, 2000);
  };

  const formatCardNumber = (text: string) => {
    // Remove all non-digits
    const cleaned = text.replace(/\D/g, '');
    // Add spaces every 4 digits
    const formatted = cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
    return formatted;
  };

  const getCardIcon = (cardType: string) => {
    switch (cardType) {
      case 'visa': return '💳';
      case 'mastercard': return '💳';
      case 'amex': return '💳';
      case 'discovery': return '💳';
      default: return '💳';
    }
  };

  if (!isLoaded) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Checkout</Text>
        </View>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Checkout</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <View style={styles.summaryContainer}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal:</Text>
              <Text style={styles.summaryValue}>R{cartTotal.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>VAT (15%):</Text>
              <Text style={styles.summaryValue}>R{(cartTotal * 0.15).toFixed(2)}</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total:</Text>
              <Text style={styles.totalValue}>R{(cartTotal * 1.15).toFixed(2)}</Text>
            </View>
          </View>
        </View>

        {/* Payment Methods */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          
          {/* Existing Cards */}
          {userCards.length > 0 && (
            <View style={styles.paymentSection}>
              <Text style={styles.paymentSectionTitle}>💳 Credit/Debit Cards</Text>
              {userCards.map((card) => (
                <TouchableOpacity
                  key={card.id}
                  style={[
                    styles.paymentMethod,
                    selectedPaymentMethod === card.id && styles.selectedPaymentMethod
                  ]}
                  onPress={() => {
                    setSelectedPaymentMethod(card.id);
                    setPaymentType('card');
                  }}
                >
                  <View style={styles.paymentMethodInfo}>
                    <Text style={styles.paymentMethodIcon}>{getCardIcon(card.cardType)}</Text>
                    <View style={styles.paymentMethodDetails}>
                      <Text style={styles.paymentMethodName}>
                        {card.nickname || `${card.cardType.charAt(0).toUpperCase() + card.cardType.slice(1)} Card`}
                      </Text>
                      <Text style={styles.paymentMethodSubtitle}>
                        {card.cardNumber} • Expires {card.expiryMonth}/{card.expiryYear}
                      </Text>
                      {card.isDefault && <Text style={styles.defaultLabel}>Default</Text>}
                    </View>
                  </View>
                  <View style={styles.radioButton}>
                    {selectedPaymentMethod === card.id && <View style={styles.radioButtonInner} />}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Existing Bank Accounts */}
          {userBanks.length > 0 && (
            <View style={styles.paymentSection}>
              <Text style={styles.paymentSectionTitle}>🏦 Bank Accounts</Text>
              {userBanks.map((bank) => (
                <TouchableOpacity
                  key={bank.id}
                  style={[
                    styles.paymentMethod,
                    selectedPaymentMethod === bank.id && styles.selectedPaymentMethod
                  ]}
                  onPress={() => {
                    setSelectedPaymentMethod(bank.id);
                    setPaymentType('bank');
                  }}
                >
                  <View style={styles.paymentMethodInfo}>
                    <Text style={styles.paymentMethodIcon}>🏦</Text>
                    <View style={styles.paymentMethodDetails}>
                      <Text style={styles.paymentMethodName}>{bank.bankName}</Text>
                      <Text style={styles.paymentMethodSubtitle}>
                        {bank.accountType.charAt(0).toUpperCase() + bank.accountType.slice(1)} • {bank.accountNumber}
                      </Text>
                      {bank.isDefault && <Text style={styles.defaultLabel}>Default</Text>}
                      {!bank.isVerified && <Text style={styles.unverifiedLabel}>Unverified</Text>}
                    </View>
                  </View>
                  <View style={styles.radioButton}>
                    {selectedPaymentMethod === bank.id && <View style={styles.radioButtonInner} />}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Add New Payment Method */}
          <TouchableOpacity
            style={styles.addPaymentButton}
            onPress={() => setShowAddPayment(true)}
          >
            <Text style={styles.addPaymentButtonText}>+ Add New Payment Method</Text>
          </TouchableOpacity>
        </View>

        {/* Complete Order Button */}
        <TouchableOpacity
          style={[
            styles.completeOrderButton,
            (!selectedPaymentMethod || isProcessing) && styles.disabledButton
          ]}
          onPress={handleCompleteOrder}
          disabled={!selectedPaymentMethod || isProcessing}
        >
          <Text style={styles.completeOrderButtonText}>
            {isProcessing ? 'Processing...' : `Complete Order • R${(cartTotal * 1.15).toFixed(2)}`}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Add Payment Method Modal */}
      <Modal
        visible={showAddPayment}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowAddPayment(false)}>
              <Text style={styles.modalCancelButton}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Add Payment Method</Text>
            <View style={styles.placeholder} />
          </View>

          <ScrollView style={styles.modalContent}>
            {/* Payment Type Selector */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Payment Type</Text>
              <View style={styles.paymentTypeSelector}>
                <TouchableOpacity
                  style={[
                    styles.paymentTypeOption,
                    paymentType === 'card' && styles.selectedPaymentType
                  ]}
                  onPress={() => setPaymentType('card')}
                >
                  <Text style={styles.paymentTypeText}>💳 Card</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.paymentTypeOption,
                    paymentType === 'bank' && styles.selectedPaymentType
                  ]}
                  onPress={() => setPaymentType('bank')}
                >
                  <Text style={styles.paymentTypeText}>🏦 Bank Account</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Card Form */}
            {paymentType === 'card' && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Card Details</Text>
                
                <TextInput
                  style={styles.input}
                  placeholder="Card Number"
                  value={formatCardNumber(newCard.cardNumber)}
                  onChangeText={(text) => setNewCard({ ...newCard, cardNumber: text.replace(/\s/g, '') })}
                  keyboardType="numeric"
                  maxLength={19} // 16 digits + 3 spaces
                />
                
                <TextInput
                  style={styles.input}
                  placeholder="Cardholder Name"
                  value={newCard.cardHolderName}
                  onChangeText={(text) => setNewCard({ ...newCard, cardHolderName: text })}
                />
                
                <View style={styles.row}>
                  <TextInput
                    style={[styles.input, styles.halfInput]}
                    placeholder="MM"
                    value={newCard.expiryMonth}
                    onChangeText={(text) => setNewCard({ ...newCard, expiryMonth: text })}
                    keyboardType="numeric"
                    maxLength={2}
                  />
                  <TextInput
                    style={[styles.input, styles.halfInput]}
                    placeholder="YYYY"
                    value={newCard.expiryYear}
                    onChangeText={(text) => setNewCard({ ...newCard, expiryYear: text })}
                    keyboardType="numeric"
                    maxLength={4}
                  />
                </View>
                
                <TextInput
                  style={styles.input}
                  placeholder="CVV"
                  value={newCard.cvv}
                  onChangeText={(text) => setNewCard({ ...newCard, cvv: text })}
                  keyboardType="numeric"
                  maxLength={4}
                  secureTextEntry
                />
                
                <TextInput
                  style={styles.input}
                  placeholder="Card Nickname (Optional)"
                  value={newCard.nickname}
                  onChangeText={(text) => setNewCard({ ...newCard, nickname: text })}
                />

                <TouchableOpacity style={styles.addButton} onPress={handleAddCard}>
                  <Text style={styles.addButtonText}>Add Card</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Bank Account Form */}
            {paymentType === 'bank' && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Bank Account Details</Text>
                
                <TextInput
                  style={styles.input}
                  placeholder="Bank Name (e.g., Standard Bank)"
                  value={newBank.bankName}
                  onChangeText={(text) => setNewBank({ ...newBank, bankName: text })}
                />
                
                <TextInput
                  style={styles.input}
                  placeholder="Account Holder Name"
                  value={newBank.accountHolderName}
                  onChangeText={(text) => setNewBank({ ...newBank, accountHolderName: text })}
                />
                
                <TextInput
                  style={styles.input}
                  placeholder="Account Number"
                  value={newBank.accountNumber}
                  onChangeText={(text) => setNewBank({ ...newBank, accountNumber: text })}
                  keyboardType="numeric"
                />
                
                <TextInput
                  style={styles.input}
                  placeholder="Branch Code"
                  value={newBank.branchCode}
                  onChangeText={(text) => setNewBank({ ...newBank, branchCode: text })}
                  keyboardType="numeric"
                />

                <TouchableOpacity style={styles.addButton} onPress={handleAddBank}>
                  <Text style={styles.addButtonText}>Add Bank Account</Text>
                </TouchableOpacity>
              </View>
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
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  summaryContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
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
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 10,
    marginTop: 10,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ff8c00',
  },
  paymentSection: {
    marginBottom: 20,
  },
  paymentSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  paymentMethod: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  selectedPaymentMethod: {
    borderColor: '#ff8c00',
    backgroundColor: '#fff8f0',
  },
  paymentMethodInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  paymentMethodIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  paymentMethodDetails: {
    flex: 1,
  },
  paymentMethodName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  paymentMethodSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  defaultLabel: {
    fontSize: 12,
    color: '#ff8c00',
    fontWeight: '600',
    marginTop: 2,
  },
  unverifiedLabel: {
    fontSize: 12,
    color: '#ff6b6b',
    fontWeight: '600',
    marginTop: 2,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ddd',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#ff8c00',
  },
  addPaymentButton: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ff8c00',
    borderStyle: 'dashed',
  },
  addPaymentButtonText: {
    color: '#ff8c00',
    fontSize: 16,
    fontWeight: '600',
  },
  completeOrderButton: {
    backgroundColor: '#ff8c00',
    borderRadius: 10,
    padding: 18,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  completeOrderButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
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
  placeholder: {
    width: 60, // Same width as cancel button for centering
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  paymentTypeSelector: {
    flexDirection: 'row',
    gap: 10,
  },
  paymentTypeOption: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#eee',
  },
  selectedPaymentType: {
    borderColor: '#ff8c00',
    backgroundColor: '#fff8f0',
  },
  paymentTypeText: {
    fontSize: 16,
    fontWeight: '600',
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
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  halfInput: {
    flex: 1,
  },
  addButton: {
    backgroundColor: '#ff8c00',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
