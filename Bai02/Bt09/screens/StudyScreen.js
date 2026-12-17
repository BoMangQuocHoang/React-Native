import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Flashcard from '../components/Flashcard';
import ProgressBar from '../components/ProgressBar';
import StudyControls from '../components/StudyControls';
import ResultSummary from '../components/ResultSummary';
import { COLORS, SHADOWS } from '../styles/theme';

export default function StudyScreen({
  deck,
  savedStatuses = {},
  onUpdateStatus,
  onResetDeck,
  onBack,
}) {
  const [sessionCards, setSessionCards] = useState(deck.cards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isReviewMode, setIsReviewMode] = useState(false);

  const currentCard = sessionCards[currentIndex];
  const totalCards = sessionCards.length;

  const { masteredCount, reviewCount, reviewCards } = useMemo(() => {
    let mastered = 0;
    const toReview = [];

    sessionCards.forEach((card) => {
      const status = savedStatuses[card.id];
      if (status === 'mastered') {
        mastered += 1;
      } else if (status === 'review') {
        toReview.push(card);
      }
    });

    return {
      masteredCount: mastered,
      reviewCount: toReview.length,
      reviewCards: toReview,
    };
  }, [sessionCards, savedStatuses]);

  const handleToggleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  const handlePrev = () => {
    if (currentIndex <= 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (currentIndex < totalCards - 1) {
      setIsFlipped(false);
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleMarkStatus = (status) => {
    if (!currentCard) return;
    onUpdateStatus(deck.id, currentCard.id, status);
  };

  const handleShuffle = () => {
    const shuffled = [...sessionCards].sort(() => Math.random() - 0.5);
    setSessionCards(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
    setIsCompleted(false);
  };

  const handleReviewMissed = () => {
    if (reviewCards.length === 0) return;
    setSessionCards(reviewCards);
    setCurrentIndex(0);
    setIsFlipped(false);
    setIsCompleted(false);
    setIsReviewMode(true);
  };

  const handleRestartAll = () => {
    onResetDeck(deck.id);
    setSessionCards(deck.cards);
    setCurrentIndex(0);
    setIsFlipped(false);
    setIsCompleted(false);
    setIsReviewMode(false);
  };

  return (
    <View style={styles.screen}>
      {/* Top Study Navigation Bar */}
      <View style={styles.topBar}>
        <Pressable onPress={onBack} style={[styles.iconBtn, SHADOWS.card]}>
          <Ionicons name="arrow-back" size={20} color={COLORS.ink} />
        </Pressable>

        <View style={styles.titleCenter}>
          <Text style={styles.eyebrow}>
            {isReviewMode ? 'CHẾ ĐỘ ÔN TẬP TẬP TRUNG' : deck.categoryLabel.toUpperCase()}
          </Text>
          <Text style={styles.deckTitle} numberOfLines={1}>
            {deck.title}
          </Text>
        </View>

        {!isCompleted ? (
          <Pressable
            onPress={handleShuffle}
            style={[styles.iconBtn, SHADOWS.card]}
            accessibilityLabel="Trộn thứ tự thẻ"
          >
            <Ionicons name="shuffle" size={19} color={deck.accentColor} />
          </Pressable>
        ) : (
          <View style={styles.iconSpacer} />
        )}
      </View>

      {isCompleted ? (
        <View style={styles.summaryWrap}>
          <ResultSummary
            deck={deck}
            totalCards={totalCards}
            masteredCount={masteredCount}
            reviewCount={reviewCount}
            reviewCards={reviewCards}
            onReviewMissed={handleReviewMissed}
            onRestart={handleRestartAll}
            onBackToDecks={onBack}
          />
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.studyScroll}
        >
          <ProgressBar
            currentIndex={currentIndex}
            total={totalCards}
            masteredCount={masteredCount}
            reviewCount={reviewCount}
            accentColor={deck.accentColor}
          />

          <View style={styles.cardStage}>
            <Flashcard
              card={currentCard}
              cardNumber={currentIndex + 1}
              totalCards={totalCards}
              deckTitle={deck.title}
              deckImage={deck.image}
              accentColor={deck.accentColor}
              isFlipped={isFlipped}
              status={currentCard ? savedStatuses[currentCard.id] : null}
              onToggleFlip={handleToggleFlip}
            />
          </View>

          <StudyControls
            canGoBack={currentIndex > 0}
            isLastCard={currentIndex === totalCards - 1}
            currentStatus={currentCard ? savedStatuses[currentCard.id] : null}
            onPrev={handlePrev}
            onNext={handleNext}
            onMarkMastered={() => handleMarkStatus('mastered')}
            onMarkReview={() => handleMarkStatus('review')}
          />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 8,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 12,
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSpacer: {
    width: 42,
    height: 42,
  },
  titleCenter: {
    flex: 1,
    alignItems: 'center',
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    color: COLORS.primary,
  },
  deckTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.ink,
    marginTop: 1,
  },
  studyScroll: {
    paddingBottom: 26,
    gap: 14,
  },
  cardStage: {
    width: '100%',
  },
  summaryWrap: {
    flex: 1,
  },
});
