import React from 'react';
import { View, Text, StyleSheet, Pressable, SafeAreaView } from 'react-native';
import { useGame } from '../context/GameContext';
import { RefreshCw } from 'lucide-react-native';

const Scoreboard = () => {
  const { players, round, bids, tricksWon, totalScores, resetGame } = useGame();

  return (
    <View style={styles.safeArea}>
      <View style={styles.container}>
        {/* Left Side: Scoreboard */}
        <View style={styles.hud}>
          <Text style={styles.hudTitle}>Scores</Text>
          {players.map(p => {
            const bid = bids[p.id] || '-';
            const won = tricksWon[p.id] || 0;
            const score = totalScores[p.id] !== undefined ? totalScores[p.id].toFixed(1) : 0;
            return (
              <View key={p.id} style={styles.hudRow}>
                <Text style={styles.name}>{p.name}</Text>
                <Text style={styles.stats}>
                  Bid: {bid} | Won: {won} | <Text style={styles.scoreText}>{score}</Text>
                </Text>
              </View>
            );
          })}
        </View>

        {/* Right Side: Round Info & Restart */}
        <View style={styles.roundInfoContainer}>
          <View style={styles.roundInfo}>
            <Text style={styles.roundText}>Round {round} / 5</Text>
          </View>
          <Pressable 
            style={({ pressed }) => [
              styles.restartButton,
              pressed && styles.restartButtonPressed
            ]}
            onPress={() => {
              resetGame();
            }}
          >
            <RefreshCw size={14} color="#fff" />
            <Text style={styles.restartText}>Restart</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingTop: 10, // Adjust based on status bar if not using react-native-safe-area-context
  },
  hud: {
    backgroundColor: 'rgba(11, 17, 14, 0.9)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    padding: 10,
    minWidth: 160,
  },
  hudTitle: {
    color: '#10b981',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  hudRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
    gap: 10,
  },
  name: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  stats: {
    color: '#94a3b8',
    fontSize: 12,
  },
  scoreText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  roundInfoContainer: {
    alignItems: 'flex-end',
    gap: 8,
  },
  roundInfo: {
    backgroundColor: 'rgba(11, 17, 14, 0.9)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  roundText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  restartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 6,
  },
  restartButtonPressed: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  restartText: {
    color: '#fff',
    fontSize: 12,
  }
});

export default Scoreboard;
