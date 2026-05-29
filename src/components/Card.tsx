import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';

const Card = ({ card, isPlayable, onClick, index = 0, isBot = false, isPlayed = false, playedPosition = '', direction = 'horizontal' }) => {
  const popAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.spring(popAnim, {
      toValue: isPlayable ? -15 : 0,
      useNativeDriver: true,
      friction: 6,
      tension: 40
    }).start();
  }, [isPlayable]);

  const handlePressIn = () => {
    if (isPlayable) {
      Animated.spring(popAnim, {
        toValue: -25,
        useNativeDriver: true,
      }).start();
    }
  };

  const handlePressOut = () => {
    if (isPlayable) {
      Animated.spring(popAnim, {
        toValue: -15,
        useNativeDriver: true,
      }).start();
    }
  };

  if (isBot && !isPlayed) {
    const botOffset = index === 0 ? 0 : (direction === 'horizontal' ? { marginLeft: -30 } : { marginTop: -45 });
    return <View style={[styles.cardBack, botOffset]} />;
  }

  const isRed = card.suit === 'Hearts' || card.suit === 'Diamonds';
  const color = isRed ? '#ef4444' : '#111827';
  
  const suitSymbol = {
    Spades: '♠',
    Hearts: '♥',
    Diamonds: '♦',
    Clubs: '♣'
  }[card.suit];
  
  let dynamicStyle = {};
  if (!isPlayed) {
    // Hand positioning
    dynamicStyle = {
      marginLeft: index === 0 ? 0 : -42, // Overlap cards tighter to fit screen
      transform: [{ translateY: popAnim }]
    };
  } else {
    // Played trick positioning
    dynamicStyle = {
      position: 'absolute',
      ...getPlayedTransform(playedPosition)
    };
  }

  return (
    <Animated.View style={[dynamicStyle]}>
      <Pressable 
        onPress={() => isPlayable && onClick && onClick(card)}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.card, isPlayable && styles.playableGlow]}
      >
        <View style={styles.topLeft}>
          <Text style={[styles.rank, { color }]}>{card.rank}</Text>
          <Text style={[styles.suit, { color }]}>{suitSymbol}</Text>
        </View>
        <View style={styles.center}>
          <Text style={[styles.centerSuit, { color }]}>{suitSymbol}</Text>
        </View>
        <View style={styles.bottomRight}>
          <Text style={[styles.rank, { color, transform: [{ rotate: '180deg' }] }]}>{card.rank}</Text>
          <Text style={[styles.suit, { color, transform: [{ rotate: '180deg' }] }]}>{suitSymbol}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
};

const getPlayedTransform = (pos) => {
  const TRICK_RADIUS = 50;
  switch (pos) {
    case 'p1': return { transform: [{ translateY: TRICK_RADIUS }] };
    case 'b1': return { transform: [{ translateX: -TRICK_RADIUS }, { rotate: '90deg' }] };
    case 'b2': return { transform: [{ translateY: -TRICK_RADIUS }] };
    case 'b3': return { transform: [{ translateX: TRICK_RADIUS }, { rotate: '-90deg' }] };
    default: return {};
  }
};

const styles = StyleSheet.create({
  card: {
    width: 60,
    height: 85,
    backgroundColor: '#fff',
    borderRadius: 6,
    padding: 4,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  cardBack: {
    width: 45,
    height: 65,
    backgroundColor: '#1e3a8a',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 3,
    elevation: 4,
  },
  // Removed botCardOffset
  topLeft: {
    alignItems: 'flex-start',
  },
  bottomRight: {
    alignItems: 'flex-end',
  },
  center: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rank: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  suit: {
    fontSize: 14,
  },
  centerSuit: {
    fontSize: 30,
  },
  playableGlow: {
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
    borderColor: '#10b981',
    borderWidth: 2,
  }
});

export default Card;
