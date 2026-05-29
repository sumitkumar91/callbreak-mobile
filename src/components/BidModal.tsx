import React from 'react';
import { View, Text, StyleSheet, Modal, Pressable } from 'react-native';

const BidModal = ({ isOpen, onSubmit, currentHand }) => {
  const bids = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
  
  // Count spades to give a hint
  const spadeCount = currentHand.filter(c => c.suit === 'Spades').length;
  const recommendedBid = Math.max(1, spadeCount);

  return (
    <Modal
      visible={isOpen}
      transparent={true}
      animationType="fade"
    >
      <View style={styles.overlay}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Place Your Bid</Text>
          <Text style={styles.subtitle}>
            You have <Text style={{fontWeight: 'bold', color: '#fff'}}>{spadeCount} Spades</Text>. 
            Minimum bid is 1.
          </Text>
          
          <View style={styles.bidGrid}>
            {bids.map(bid => (
              <Pressable
                key={bid}
                style={({ pressed }) => [
                  styles.bidButton,
                  pressed && styles.bidButtonPressed,
                  bid === recommendedBid && styles.recommendedButton
                ]}
                onPress={() => onSubmit(bid)}
              >
                <Text style={styles.bidText}>{bid}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    paddingTop: '20%', // Keeps it higher up so cards are visible below
  },
  modalContent: {
    width: '90%',
    maxWidth: 400,
    backgroundColor: 'rgba(17, 24, 39, 0.9)',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 20,
    textAlign: 'center',
  },
  bidGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
  bidButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bidButtonPressed: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
    transform: [{ scale: 1.1 }],
  },
  recommendedButton: {
    borderColor: '#10b981',
    borderWidth: 2,
  },
  bidText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  }
});

export default BidModal;
