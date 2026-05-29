import { Slot } from 'expo-router';
import { GameProvider } from '../context/GameContext';
import { StatusBar } from 'expo-status-bar';
import React from 'react';

export default function RootLayout() {
  return (
    <GameProvider>
      <StatusBar style="light" />
      <Slot />
    </GameProvider>
  );
}
