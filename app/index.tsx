import React from 'react';
import { GameProvider } from '../src/context/GameContext';
import AppContent from '../src/AppContent';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <GameProvider>
      <StatusBar style="light" />
      <AppContent />
    </GameProvider>
  );
}
