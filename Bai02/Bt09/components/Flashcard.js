import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../styles/theme';

export default function Flashcard({
  card,
  cardNumber = 1,
  totalCards = 10,
  deckTitle = '',
  deckImage,
  accentColor = COLORS.primary,
  isFlipped = false,
  status = null,
  onToggleFlip,
}) {
  const flipAnim = useRef(new Animated.Value(isFlipped ? 180 : 0)).current;
  const enterAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const speakAnim = useRef(new Animated.Value(0)).current;
  const [isSpeaking, setIsSpeaking] = useState(false);

  // 3D Y-axis flip interpolation whenever isFlipped changes
  useEffect(() => {
    Animated.spring(flipAnim, {
      toValue: isFlipped ? 180 : 0,
      friction: 8,
      tension: 58,
      useNativeDriver: true,
    }).start();
  }, [isFlipped, flipAnim]);

  // Smooth card entrance transition when switching between cards
  useEffect(() => {
    enterAnim.setValue(0);
    Animated.spring(enterAnim, {
      toValue: 1,
      friction: 8,
      tension: 75,
      useNativeDriver: true,
    }).start();
  }, [card?.id, enterAnim]);

  // Subtle living pulse for the flip prompt
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1100,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1100,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  const handlePronouncePress = () => {
    setIsSpeaking(true);
    speakAnim.setValue(0);
    Animated.sequence([
      Animated.timing(speakAnim, {
        toValue: 1,
        duration: 280,
        useNativeDriver: true,
      }),
      Animated.timing(speakAnim, {
        toValue: 0,
        duration: 520,
        useNativeDriver: true,
      }),
    ]).start(() => setIsSpeaking(false));
  };

  if (!card) return null;

  const frontRotateY = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backRotateY = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const frontOpacity = flipAnim.interpolate({
    inputRange: [0, 89, 90, 180],
    outputRange: [1, 1, 0, 0],
  });

  const backOpacity = flipAnim.interpolate({
    inputRange: [0, 89, 90, 180],
    outputRange: [0, 0, 1, 1],
  });

  const cardScale = enterAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.95, 1],
  });

  const cardTranslateY = enterAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [12, 0],
  });

  const speakScale = speakAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.07],
  });

  const statusBadge =
    status === 'mastered'
      ? {
          label: 'Đã nhớ',
          icon: 'checkmark-circle',
          bg: COLORS.masteredSoft,
          border: COLORS.masteredBorder,
          color: COLORS.mastered,
        }
      : status === 'review'
        ? {
            label: 'Cần ôn tập',
            icon: 'refresh-circle',
            bg: COLORS.reviewSoft,
            border: COLORS.reviewBorder,
            color: COLORS.review,
          }
        : null;

  return (
    <Animated.View
      style={[
        styles.wrapper,
        {
          opacity: enterAnim,
          transform: [{ scale: cardScale }, { translateY: cardTranslateY }],
        },
      ]}
    >
      <Pressable
        onPress={onToggleFlip}
        style={styles.pressContainer}
        accessibilityRole="button"
        accessibilityLabel={`Thẻ từ vựng ${card.english}, nhấn để lật thẻ`}
      >
        {/* FRONT FACE: ENGLISH WORD */}
        <Animated.View
          pointerEvents={isFlipped ? 'none' : 'auto'}
          style={[
            styles.cardFace,
            styles.frontFace,
            SHADOWS.flashcard,
            {
              opacity: frontOpacity,
              transform: [{ perspective: 1200 }, { rotateY: frontRotateY }],
            },
          ]}
        >
          <View style={styles.faceTopBar}>
            <View style={styles.deckMiniTag}>
              {deckImage ? (
                <Image source={deckImage} style={styles.deckThumb} />
              ) : null}
              <Text style={styles.deckMiniText} numberOfLines={1}>
                {deckTitle} · #{String(cardNumber).padStart(2, '0')}/{totalCards}
              </Text>
            </View>

            {statusBadge ? (
              <View
                style={[
                  styles.statusChip,
                  {
                    backgroundColor: statusBadge.bg,
                    borderColor: statusBadge.border,
                  },
                ]}
              >
                <Ionicons
                  name={statusBadge.icon}
                  size={13}
                  color={statusBadge.color}
                />
                <Text style={[styles.statusText, { color: statusBadge.color }]}>
                  {statusBadge.label}
                </Text>
              </View>
            ) : (
              <View style={styles.sideLabelPill}>
                <Text style={styles.sideLabelText}>ENGLISH</Text>
              </View>
            )}
          </View>

          <View style={styles.frontCenter}>
            <View style={[styles.posBadge, { borderColor: `${accentColor}30` }]}>
              <Text style={[styles.posText, { color: accentColor }]}>
                {card.partOfSpeech}
              </Text>
            </View>

            <Text style={styles.englishWord} adjustsFontSizeToFit numberOfLines={1}>
              {card.english}
            </Text>

            <Animated.View style={{ transform: [{ scale: speakScale }] }}>
              <Pressable
                onPress={(e) => {
                  e.stopPropagation?.();
                  handlePronouncePress();
                }}
                style={[
                  styles.ipaPill,
                  isSpeaking && {
                    backgroundColor: COLORS.primarySoft,
                    borderColor: COLORS.primaryBorder,
                  },
                ]}
              >
                <Ionicons
                  name={isSpeaking ? 'volume-high' : 'volume-medium-outline'}
                  size={16}
                  color={accentColor}
                />
                <Text style={styles.ipaText}>{card.ipa}</Text>
                {isSpeaking ? (
                  <Text style={[styles.speakingTag, { color: accentColor }]}>
                    Đang đọc
                  </Text>
                ) : null}
              </Pressable>
            </Animated.View>

            <View style={styles.exampleBox}>
              <Text style={styles.exampleLabel}>VÍ DỤ NGỮ CẢNH</Text>
              <Text style={styles.exampleEn}>“{card.exampleEn}”</Text>
            </View>
          </View>

          <Animated.View
            style={[styles.flipHintBar, { transform: [{ scale: pulseAnim }] }]}
          >
            <Ionicons name="sync-outline" size={15} color={accentColor} />
            <Text style={[styles.flipHintText, { color: accentColor }]}>
              Nhấn thẻ để lật xem nghĩa tiếng Việt
            </Text>
          </Animated.View>
        </Animated.View>

        {/* BACK FACE: VIETNAMESE MEANING */}
        <Animated.View
          pointerEvents={isFlipped ? 'auto' : 'none'}
          style={[
            styles.cardFace,
            styles.backFace,
            SHADOWS.flashcard,
            {
              opacity: backOpacity,
              transform: [{ perspective: 1200 }, { rotateY: backRotateY }],
            },
          ]}
        >
          <View style={styles.faceTopBar}>
            <View style={styles.backWordBadge}>
              <Text style={styles.backWordSmall}>{card.english}</Text>
              <Text style={styles.backIpaSmall}>{card.ipa}</Text>
            </View>

            <View style={styles.backSideLabelPill}>
              <Text style={styles.backSideLabelText}>TIẾNG VIỆT</Text>
            </View>
          </View>

          <View style={styles.backBody}>
            <Text style={styles.shortMeaning}>{card.shortMeaning}</Text>
            <Text style={styles.vietnameseFull}>{card.vietnamese}</Text>

            <View style={styles.bilingualBox}>
              <Text style={styles.bilingualEn}>{card.exampleEn}</Text>
              <View style={styles.bilingualDivider} />
              <Text style={styles.bilingualVi}>{card.exampleVi}</Text>
            </View>

            <View style={styles.synonymsRow}>
              <Text style={styles.synonymsTitle}>Đồng nghĩa:</Text>
              <View style={styles.synonymsWrap}>
                {card.synonyms.map((syn) => (
                  <View key={syn} style={styles.synonymChip}>
                    <Text style={styles.synonymText}>{syn}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.tipBox}>
              <Ionicons name="bulb" size={15} color={COLORS.accentBright} />
              <Text style={styles.tipText}>{card.memoryTip}</Text>
            </View>
          </View>

          <View style={styles.backFlipHintBar}>
            <Ionicons name="sync-outline" size={14} color={COLORS.inkMuted} />
            <Text style={styles.backFlipHintText}>
              Nhấn để lật lại mặt tiếng Anh
            </Text>
          </View>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  pressContainer: {
    width: '100%',
    height: 392,
    position: 'relative',
  },
  cardFace: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 26,
    padding: 20,
    justifyContent: 'space-between',
    backfaceVisibility: 'hidden',
  },
  frontFace: {
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  backFace: {
    backgroundColor: COLORS.surfaceDark,
    borderWidth: 1.5,
    borderColor: COLORS.borderDark,
  },
  faceTopBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  deckMiniTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  deckThumb: {
    width: 24,
    height: 24,
    borderRadius: 8,
  },
  deckMiniText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkSecondary,
    flexShrink: 1,
  },
  sideLabelPill: {
    backgroundColor: COLORS.surfaceSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  sideLabelText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    color: COLORS.inkSecondary,
  },
  statusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '800',
  },
  frontCenter: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  posBadge: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    marginBottom: 12,
  },
  posText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  englishWord: {
    fontSize: 36,
    fontWeight: '900',
    color: COLORS.ink,
    letterSpacing: -0.7,
    textAlign: 'center',
  },
  ipaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 10,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  ipaText: {
    fontSize: 14.5,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  speakingTag: {
    fontSize: 11,
    fontWeight: '800',
    marginLeft: 2,
  },
  exampleBox: {
    marginTop: 18,
    width: '100%',
    backgroundColor: COLORS.canvas,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  exampleLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    color: COLORS.inkMuted,
    marginBottom: 4,
  },
  exampleEn: {
    fontSize: 13.5,
    lineHeight: 19,
    color: COLORS.ink,
    fontStyle: 'italic',
  },
  flipHintBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.primarySoft,
    paddingVertical: 9,
    borderRadius: 12,
  },
  flipHintText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  backWordBadge: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    flex: 1,
  },
  backWordSmall: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.white,
  },
  backIpaSmall: {
    fontSize: 12.5,
    color: COLORS.inkMuted,
  },
  backSideLabelPill: {
    backgroundColor: COLORS.surfaceDarkSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
  },
  backSideLabelText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    color: COLORS.accentBright,
  },
  backBody: {
    gap: 10,
  },
  shortMeaning: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.accentBright,
    letterSpacing: -0.3,
  },
  vietnameseFull: {
    fontSize: 14.5,
    lineHeight: 20,
    fontWeight: '600',
    color: COLORS.white,
  },
  bilingualBox: {
    backgroundColor: COLORS.surfaceDarkSoft,
    borderRadius: 15,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
  },
  bilingualEn: {
    fontSize: 12.5,
    lineHeight: 17.5,
    color: '#CBD5E1',
    fontStyle: 'italic',
  },
  bilingualDivider: {
    height: 1,
    backgroundColor: COLORS.borderDark,
    marginVertical: 7,
  },
  bilingualVi: {
    fontSize: 12.5,
    lineHeight: 18,
    color: COLORS.white,
    fontWeight: '600',
  },
  synonymsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  synonymsTitle: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.inkMuted,
  },
  synonymsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  synonymChip: {
    backgroundColor: 'rgba(79, 70, 229, 0.25)',
    borderWidth: 1,
    borderColor: 'rgba(129, 140, 248, 0.35)',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  synonymText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#C7D2FE',
  },
  tipBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
    backgroundColor: 'rgba(245, 158, 11, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.28)',
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  tipText: {
    flex: 1,
    fontSize: 11.5,
    lineHeight: 16.5,
    color: '#FDE68A',
    fontWeight: '600',
  },
  backFlipHintBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingTop: 4,
  },
  backFlipHintText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkMuted,
  },
});
