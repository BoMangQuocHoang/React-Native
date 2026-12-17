import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../styles/theme';

const CONFETTI_SPECS = [
  { color: '#4F46E5', x: -115, y: -62, size: 10, rot: '240deg' },
  { color: '#F59E0B', x: -72, y: -96, size: 12, rot: '-180deg' },
  { color: '#059669', x: -24, y: -110, size: 9, rot: '310deg' },
  { color: '#E11D48', x: 32, y: -104, size: 11, rot: '-260deg' },
  { color: '#0EA5E9', x: 88, y: -86, size: 10, rot: '200deg' },
  { color: '#8B5CF6', x: 122, y: -52, size: 9, rot: '-320deg' },
  { color: '#10B981', x: -94, y: -18, size: 8, rot: '160deg' },
  { color: '#F97316', x: 96, y: -12, size: 8, rot: '-150deg' },
];

export default function ResultSummary({
  deck,
  totalCards = 10,
  masteredCount = 0,
  reviewCount = 0,
  reviewCards = [],
  onReviewMissed,
  onRestart,
  onBackToDecks,
}) {
  const cardFadeAnim = useRef(new Animated.Value(0)).current;
  const trophyScaleAnim = useRef(new Animated.Value(0.35)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const progressBarAnim = useRef(new Animated.Value(0)).current;
  const confettiAnim = useRef(new Animated.Value(0)).current;

  const accuracy = totalCards > 0 ? Math.round((masteredCount / totalCards) * 100) : 0;
  const isGreatScore = accuracy >= 75;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(cardFadeAnim, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
      }),
      Animated.spring(trophyScaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 70,
        useNativeDriver: true,
      }),
      Animated.timing(confettiAnim, {
        toValue: 1,
        duration: 1150,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(progressBarAnim, {
        toValue: accuracy / 100,
        duration: 750,
        delay: 180,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }),
    ]).start();

    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -6,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    floatLoop.start();
    return () => floatLoop.stop();
  }, [
    accuracy,
    cardFadeAnim,
    confettiAnim,
    floatAnim,
    progressBarAnim,
    trophyScaleAnim,
  ]);

  const barWidth = progressBarAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const headline =
    accuracy === 100
      ? 'Tuyệt đối 100%! Bậc thầy ghi nhớ'
      : isGreatScore
        ? 'Xuất sắc! Hoàn thành bộ từ vựng'
        : 'Hoàn thành lượt học hôm nay!';

  const subMessage =
    reviewCards.length > 0
      ? `Bạn đã nhớ ${masteredCount}/${totalCards} thẻ. Hãy ôn lại ${reviewCards.length} từ cần củng cố để đạt 100%!`
      : `Bạn đã ghi nhớ toàn bộ ${totalCards} thẻ trong bộ "${deck?.title}". Tuyệt vời!`;

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      <Animated.View
        style={[
          styles.heroCard,
          SHADOWS.hero,
          {
            opacity: cardFadeAnim,
            transform: [
              {
                translateY: cardFadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                }),
              },
            ],
          },
        ]}
      >
        <View style={styles.celebrationStage}>
          {CONFETTI_SPECS.map((item, idx) => {
            const tx = confettiAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, item.x],
            });
            const ty = confettiAnim.interpolate({
              inputRange: [0, 0.55, 1],
              outputRange: [0, item.y, item.y + 38],
            });
            const rot = confettiAnim.interpolate({
              inputRange: [0, 1],
              outputRange: ['0deg', item.rot],
            });
            const opacity = confettiAnim.interpolate({
              inputRange: [0, 0.2, 0.85, 1],
              outputRange: [0, 1, 1, 0],
            });

            return (
              <Animated.View
                key={idx}
                style={[
                  styles.confettiPiece,
                  {
                    width: item.size,
                    height: item.size,
                    backgroundColor: item.color,
                    opacity,
                    transform: [
                      { translateX: tx },
                      { translateY: ty },
                      { rotate: rot },
                    ],
                  },
                ]}
              />
            );
          })}

          <Animated.View
            style={[
              styles.trophyBadge,
              {
                transform: [
                  { scale: trophyScaleAnim },
                  { translateY: floatAnim },
                ],
              },
            ]}
          >
            <Ionicons
              name={isGreatScore ? 'trophy' : 'ribbon'}
              size={38}
              color={COLORS.accentBright}
            />
          </Animated.View>
        </View>

        <View style={styles.deckBannerPill}>
          {deck?.image ? (
            <Image source={deck.image} style={styles.deckMiniImg} />
          ) : null}
          <Text style={styles.deckBannerTitle} numberOfLines={1}>
            {deck?.title}
          </Text>
        </View>

        <Text style={styles.headline}>{headline}</Text>
        <Text style={styles.subMessage}>{subMessage}</Text>

        <View style={styles.accuracyBox}>
          <View style={styles.accuracyHeader}>
            <Text style={styles.accuracyLabel}>TỶ LỆ GHI NHỚ</Text>
            <Text style={styles.accuracyValue}>{accuracy}%</Text>
          </View>
          <View style={styles.accuracyTrack}>
            <Animated.View
              style={[
                styles.accuracyFill,
                {
                  width: barWidth,
                  backgroundColor: isGreatScore
                    ? COLORS.mastered
                    : COLORS.accentBright,
                },
              ]}
            />
          </View>
        </View>
      </Animated.View>

      <View style={styles.metricsRow}>
        <View style={[styles.metricCard, SHADOWS.card]}>
          <View style={[styles.metricIcon, { backgroundColor: COLORS.primarySoft }]}>
            <Ionicons name="layers" size={18} color={COLORS.primary} />
          </View>
          <Text style={styles.metricNumber}>{totalCards}</Text>
          <Text style={styles.metricLabel}>Tổng số thẻ</Text>
        </View>

        <View style={[styles.metricCard, SHADOWS.card]}>
          <View style={[styles.metricIcon, { backgroundColor: COLORS.masteredSoft }]}>
            <Ionicons name="checkmark-circle" size={18} color={COLORS.mastered} />
          </View>
          <Text style={[styles.metricNumber, { color: COLORS.mastered }]}>
            {masteredCount}
          </Text>
          <Text style={styles.metricLabel}>Đã nhớ</Text>
        </View>

        <View style={[styles.metricCard, SHADOWS.card]}>
          <View style={[styles.metricIcon, { backgroundColor: COLORS.reviewSoft }]}>
            <Ionicons name="refresh-circle" size={18} color={COLORS.review} />
          </View>
          <Text style={[styles.metricNumber, { color: COLORS.review }]}>
            {reviewCount}
          </Text>
          <Text style={styles.metricLabel}>Cần ôn tập</Text>
        </View>
      </View>

      {reviewCards.length > 0 ? (
        <View style={[styles.reviewListCard, SHADOWS.card]}>
          <View style={styles.reviewHeader}>
            <Ionicons name="bookmark" size={16} color={COLORS.review} />
            <Text style={styles.reviewHeaderTitle}>
              Từ vựng cần ôn tập lại ({reviewCards.length})
            </Text>
          </View>
          <View style={styles.reviewChipsWrap}>
            {reviewCards.map((item) => (
              <View key={item.id} style={styles.reviewWordItem}>
                <Text style={styles.reviewWordEn}>{item.english}</Text>
                <Text style={styles.reviewWordVi} numberOfLines={1}>
                  {item.shortMeaning}
                </Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}

      <View style={styles.actionsStack}>
        {reviewCards.length > 0 ? (
          <Pressable
            onPress={onReviewMissed}
            style={[styles.primaryAction, styles.reviewCta, SHADOWS.elevated]}
          >
            <Ionicons name="flash" size={18} color={COLORS.white} />
            <Text style={styles.primaryActionText}>
              Ôn lại các từ cần ôn tập ({reviewCards.length})
            </Text>
          </Pressable>
        ) : null}

        <Pressable
          onPress={onRestart}
          style={[styles.primaryAction, styles.restartCta, SHADOWS.card]}
        >
          <Ionicons name="reload" size={17} color={COLORS.white} />
          <Text style={styles.primaryActionText}>Học lại toàn bộ bộ từ</Text>
        </Pressable>

        <Pressable
          onPress={onBackToDecks}
          style={[styles.secondaryAction, SHADOWS.card]}
        >
          <Ionicons name="grid-outline" size={17} color={COLORS.ink} />
          <Text style={styles.secondaryActionText}>Chọn bộ từ vựng khác</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 28,
    gap: 14,
  },
  heroCard: {
    backgroundColor: COLORS.surfaceDark,
    borderRadius: 26,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderDark,
  },
  celebrationStage: {
    width: 120,
    height: 92,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  confettiPiece: {
    position: 'absolute',
    borderRadius: 3,
  },
  trophyBadge: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: COLORS.surfaceDarkSoft,
    borderWidth: 1.5,
    borderColor: 'rgba(245, 158, 11, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deckBannerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: COLORS.surfaceDarkSoft,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    marginTop: 4,
  },
  deckMiniImg: {
    width: 18,
    height: 18,
    borderRadius: 6,
  },
  deckBannerTitle: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#CBD5E1',
  },
  headline: {
    fontSize: 21,
    fontWeight: '900',
    color: COLORS.white,
    textAlign: 'center',
    marginTop: 12,
    letterSpacing: -0.3,
  },
  subMessage: {
    fontSize: 13,
    lineHeight: 19,
    color: '#CBD5E1',
    textAlign: 'center',
    marginTop: 6,
  },
  accuracyBox: {
    width: '100%',
    backgroundColor: COLORS.surfaceDarkSoft,
    borderRadius: 16,
    padding: 13,
    marginTop: 16,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
  },
  accuracyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  accuracyLabel: {
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.9,
    color: COLORS.inkMuted,
  },
  accuracyValue: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.white,
  },
  accuracyTrack: {
    height: 9,
    borderRadius: 999,
    backgroundColor: '#0F172A',
    overflow: 'hidden',
  },
  accuracyFill: {
    height: '100%',
    borderRadius: 999,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  metricCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  metricIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  metricNumber: {
    fontSize: 21,
    fontWeight: '900',
    color: COLORS.ink,
  },
  metricLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.inkSecondary,
    marginTop: 2,
  },
  reviewListCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 10,
  },
  reviewHeaderTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.ink,
  },
  reviewChipsWrap: {
    gap: 8,
  },
  reviewWordItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.reviewSoft,
    borderWidth: 1,
    borderColor: COLORS.reviewBorder,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 10,
  },
  reviewWordEn: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.review,
  },
  reviewWordVi: {
    flex: 1,
    textAlign: 'right',
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  actionsStack: {
    gap: 10,
    marginTop: 2,
  },
  primaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 16,
  },
  reviewCta: {
    backgroundColor: COLORS.review,
  },
  restartCta: {
    backgroundColor: COLORS.primary,
  },
  primaryActionText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.white,
  },
  secondaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  secondaryActionText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.ink,
  },
});
