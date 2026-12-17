import React, { useMemo, useRef, useState } from 'react';
import { Animated, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import DeckSelectionScreen from './screens/DeckSelectionScreen';
import StudyScreen from './screens/StudyScreen';
import { VOCAB_DECKS } from './data/flashcardsData';
import { COLORS } from './styles/theme';

export default function App() {
  const [selectedDeckId, setSelectedDeckId] = useState(null);
  const [deckProgress, setDeckProgress] = useState({
    'ielts-academic': {
      'ielts-1': 'mastered',
      'ielts-2': 'mastered',
      'ielts-3': 'review',
    },
  });

  const transitionAnim = useRef(new Animated.Value(1)).current;

  const selectedDeck = useMemo(
    () => VOCAB_DECKS.find((d) => d.id === selectedDeckId) || null,
    [selectedDeckId]
  );

  const animateScreenSwitch = (nextDeckId) => {
    transitionAnim.setValue(0.92);
    setSelectedDeckId(nextDeckId);
    Animated.spring(transitionAnim, {
      toValue: 1,
      friction: 8,
      tension: 85,
      useNativeDriver: true,
    }).start();
  };

  const handleUpdateStatus = (deckId, cardId, status) => {
    setDeckProgress((prev) => ({
      ...prev,
      [deckId]: {
        ...(prev[deckId] || {}),
        [cardId]: status,
      },
    }));
  };

  const handleResetDeck = (deckId) => {
    setDeckProgress((prev) => ({
      ...prev,
      [deckId]: {},
    }));
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.canvas} />
        <Animated.View
          style={[
            styles.content,
            {
              opacity: transitionAnim,
              transform: [{ scale: transitionAnim }],
            },
          ]}
        >
          {selectedDeck ? (
            <StudyScreen
              key={selectedDeck.id}
              deck={selectedDeck}
              savedStatuses={deckProgress[selectedDeck.id] || {}}
              onUpdateStatus={handleUpdateStatus}
              onResetDeck={handleResetDeck}
              onBack={() => animateScreenSwitch(null)}
            />
          ) : (
            <DeckSelectionScreen
              deckProgress={deckProgress}
              onSelectDeck={(deck) => animateScreenSwitch(deck.id)}
            />
          )}
        </Animated.View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  content: {
    flex: 1,
  },
});
