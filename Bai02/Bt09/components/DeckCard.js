import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../styles/theme';

export default function DeckCard({
  deck,
  index = 0,
  masteredCount = 0,
  reviewCount = 0,
  onPress,
}) {
  const mountAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(mountAnim, {
      toValue: 1,
      duration: 420,
      delay: Math.min(index * 70, 350),
      useNativeDriver: true,
    }).start();
  }, [index, mountAnim]);

  const totalCards = deck.cards.length;
  const masteryRatio = totalCards > 0 ? masteredCount / totalCards : 0;
  const masteryPercent = Math.round(masteryRatio * 100);
  const hasStarted = masteredCount > 0 || reviewCount > 0;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.975,
      friction: 7,
      tension: 120,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 7,
      tension: 120,
      useNativeDriver: true,
    }).start();
  };

  const translateY = mountAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [18, 0],
  });

  return (
    <Animated.View
      style={[
        styles.wrapper,
        {
          opacity: mountAnim,
          transform: [{ translateY }, { scale: scaleAnim }],
        },
      ]}
    >
      <Pressable
        onPress={() => onPress && onPress(deck)}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.card, SHADOWS.card]}
      >
        <View style={styles.coverWrap}>
          <Image source={deck.image} style={styles.coverImage} resizeMode="cover" />
          <View style={styles.coverScrim} />

          <View style={styles.coverTopRow}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryBadgeText}>{deck.categoryLabel}</Text>
            </View>
            <View style={[styles.levelBadge, { backgroundColor: deck.accentColor }]}>
              <Text style={styles.levelBadgeText}>Trình độ {deck.level}</Text>
            </View>
          </View>

          <View style={styles.coverBottomRow}>
            <View style={styles.metaPill}>
              <Ionicons name="layers-outline" size={13} color={COLORS.white} />
              <Text style={styles.metaPillText}>{totalCards} thẻ</Text>
            </View>
            <View style={styles.metaPill}>
              <Ionicons name="time-outline" size={13} color={COLORS.white} />
              <Text style={styles.metaPillText}>~{deck.estimatedMinutes} phút</Text>
            </View>
          </View>
        </View>

        <View style={styles.body}>
          <Text style={styles.title} numberOfLines={1}>
            {deck.title}
          </Text>
          <Text style={styles.subtitle} numberOfLines={2}>
            {deck.subtitle}
          </Text>

          <View style={styles.footer}>
            <View style={styles.progressColumn}>
              <View style={styles.progressLabelRow}>
                <Text style={styles.progressLabel}>
                  {hasStarted
                    ? `${masteredCount}/${totalCards} đã nhớ`
                    : 'Chưa bắt đầu'}
                </Text>
                <Text style={styles.progressPercent}>{masteryPercent}%</Text>
              </View>
              <View style={styles.track}>
                <View
                  style={[
                    styles.fill,
                    {
                      width: `${masteryPercent}%`,
                      backgroundColor:
                        masteryPercent === 100 ? COLORS.mastered : deck.accentColor,
                    },
                  ]}
                />
              </View>
            </View>

            <View
              style={[
                styles.ctaButton,
                { backgroundColor: hasStarted ? COLORS.surfaceDark : deck.accentColor },
              ]}
            >
              <Text style={styles.ctaText}>
                {hasStarted ? 'Ôn tập' : 'Học ngay'}
              </Text>
              <Ionicons name="arrow-forward" size={14} color={COLORS.white} />
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  coverWrap: {
    height: 148,
    position: 'relative',
    backgroundColor: COLORS.surfaceDark,
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  coverScrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.34)',
  },
  coverTopRow: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
  },
  categoryBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.ink,
    letterSpacing: 0.2,
  },
  levelBadge: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
  },
  levelBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.white,
  },
  coverBottomRow: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    flexDirection: 'row',
    gap: 8,
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(15, 23, 42, 0.72)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  metaPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  body: {
    padding: 16,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.ink,
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.inkSecondary,
    marginTop: 4,
  },
  footer: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceSoft,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  progressColumn: {
    flex: 1,
  },
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  progressLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  progressPercent: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primary,
  },
  track: {
    height: 7,
    borderRadius: 999,
    backgroundColor: COLORS.surfaceSoft,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 999,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 12,
  },
  ctaText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: COLORS.white,
  },
});
