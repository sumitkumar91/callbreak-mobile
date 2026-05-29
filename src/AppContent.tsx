import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import { useGame } from './context/GameContext';
import Card from './components/Card';
import BidModal from './components/BidModal';
import Scoreboard from './components/Scoreboard';
import { isValidPlay } from './engine/gameRules';

const { width, height } = Dimensions.get('window');

const AppContent = () => {
  const { 
    gameState, hands, players, currentTrick, turnIndex, 
    playCard, startRound, nextRound, resetGame, placeHumanBid 
  } = useGame();

  useEffect(() => {
    if (gameState === 'START') {
      startRound();
    }
  }, [gameState, startRound]);

  const p1Hand = hands.p1 || [];
  const isP1Turn = gameState === 'PLAYING' && turnIndex === 0;

  const renderBotHand = (botId, direction) => {
    const hand = hands[botId] || [];
    return (
      <View style={[styles.handContainer, direction === 'horizontal' ? styles.horizontal : styles.vertical]}>
        {hand.map((c, i) => (
          <Card key={c.id || i} isBot={true} index={i} direction={direction} />
        ))}
      </View>
    );
  };

  const renderTrickCard = (playerId) => {
    const trickEntry = currentTrick.find(t => t.playerId === playerId);
    if (!trickEntry) return null;
    return (
      <Card 
        card={trickEntry.card} 
        isPlayed={true} 
        playedPosition={playerId}
        isPlayable={false}
      />
    );
  };

  return (
    <View style={styles.appContainer}>
      <Scoreboard />
      
      {/* Bid Modal Overlay - controlled via state but rendered if bidding */}
      {gameState === 'BIDDING' && (
        <BidModal 
          isOpen={true} 
          currentHand={p1Hand}
          onSubmit={(bid) => {
            placeHumanBid(bid);
          }} 
        />
      )}

      {/* Round Over Modal */}
      {gameState === 'ROUND_OVER' && (
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Round Over</Text>
            <Pressable style={styles.primaryBtn} onPress={nextRound}>
              <Text style={styles.primaryBtnText}>Next Round</Text>
            </Pressable>
          </View>
        </View>
      )}

      {/* Game Over Modal */}
      {gameState === 'GAME_OVER' && (
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Game Over</Text>
            <Text style={styles.modalText}>Check the scoreboard for final scores.</Text>
            <Pressable style={[styles.primaryBtn, {marginTop: 20}]} onPress={resetGame}>
              <Text style={styles.primaryBtnText}>Play Again</Text>
            </Pressable>
          </View>
        </View>
      )}

      {/* Top: Bot 2 */}
      <View style={styles.topSection}>
        {renderBotHand('b2', 'horizontal')}
        {gameState === 'PLAYING' && turnIndex === 2 && <Text style={[styles.turnIndicator, styles.turnB2]}>Bot 2's Turn</Text>}
      </View>

      {/* Middle: Bot 1, Table, Bot 3 */}
      <View style={styles.middleSection}>
        <View style={{position: 'relative'}}>
          {renderBotHand('b1', 'vertical')}
          {gameState === 'PLAYING' && turnIndex === 1 && <Text style={[styles.turnIndicator, styles.turnB1]}>Bot 1's Turn</Text>}
        </View>

        <View style={styles.tableArea}>
          <View style={styles.playedCardsContainer}>
            {renderTrickCard('p1')}
            {renderTrickCard('b1')}
            {renderTrickCard('b2')}
            {renderTrickCard('b3')}
          </View>
        </View>

        <View style={{position: 'relative'}}>
          {renderBotHand('b3', 'vertical')}
          {gameState === 'PLAYING' && turnIndex === 3 && <Text style={[styles.turnIndicator, styles.turnB3]}>Bot 3's Turn</Text>}
        </View>
      </View>

      {/* Bottom: Player 1 */}
      <View style={styles.bottomSection}>
        {gameState === 'PLAYING' && turnIndex === 0 && <Text style={[styles.turnIndicator, styles.turnP1]}>Your Turn</Text>}
        <View style={styles.playerHand}>
          {p1Hand.map((card, idx) => {
            const isPlayable = isP1Turn && isValidPlay(card, currentTrick, p1Hand);
            return (
              <Card 
                key={card.id} 
                card={card} 
                index={idx} 
                isPlayable={isPlayable}
                onClick={() => playCard('p1', card)}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
};

const TRICK_RADIUS = width * 0.4; // Responsive trick radius

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#0b110e',
    justifyContent: 'space-between',
  },
  topSection: {
    height: '25%',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 80, // Space for HUD
  },
  middleSection: {
    height: '40%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  bottomSection: {
    height: '35%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 40,
  },
  handContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  horizontal: {
    flexDirection: 'row',
  },
  vertical: {
    flexDirection: 'column',
  },
  playerHand: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tableArea: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -TRICK_RADIUS }, { translateY: -TRICK_RADIUS }],
    width: TRICK_RADIUS * 2,
    height: TRICK_RADIUS * 2,
    borderRadius: TRICK_RADIUS,
    borderWidth: 2,
    borderColor: '#1d402b',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 0,
  },
  playedCardsContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  turnIndicator: {
    position: 'absolute',
    backgroundColor: '#10b981',
    color: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: 'bold',
    overflow: 'hidden',
    zIndex: 50,
  },
  turnP1: { top: -30, left: '50%', transform: [{ translateX: -40 }] },
  turnB2: { bottom: -30, left: '50%', transform: [{ translateX: -40 }] },
  turnB1: { right: -60, top: '50%', transform: [{ translateY: -10 }] },
  turnB3: { left: -60, top: '50%', transform: [{ translateY: -10 }] },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modal: {
    backgroundColor: 'rgba(17, 24, 39, 0.9)',
    padding: 30,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  modalText: {
    color: '#94a3b8',
    marginBottom: 10,
  },
  primaryBtn: {
    backgroundColor: '#10b981',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  primaryBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  }
});

export default AppContent;
