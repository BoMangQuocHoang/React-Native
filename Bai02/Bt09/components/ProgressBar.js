import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { COLORS, SHADOWS } from '../styles/theme';

export default function ProgressBar({
  currentIndex = 0,
  total = 10,
  masteredCount = 0,
  reviewCount = 0,
  accentColor = COLORS.primary,
}) {
  const safeTotal = Math.max(total, 1);
  const currentStep = Math.min(currentIndex + 1, safeTotal);
  const targetRatio = currentStep / safeTotal;
  const percent = Math.round(targetRatio * 100);
  const remainingCount = Math.max(safeTotal - masteredCount - reviewCount, 0);

  const widthAnim = useRef(new Animated.Value(targetRatio)).current;

  useEffect(() => {
    Animated.timing(widthAnim, {
      toValue: targetRatio,
      duration: 360,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [targetRatio, widthAnim]);

  const barWidth = widthAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={[styles.container, SHADOWS.card]}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.eyebrow}>TIẾN ĐỘ HỌC TẬP</Text>
          <Text style={styles.counter}>
            {currentStep}/{safeTotal} thẻ
          </Text>
        </View>

        <View style={styles.rightBadges}>
          <View style={styles.percentPill}>
            <Text style={[styles.percentText, { color: accentColor }]}>
              {percent}%
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            {
              width: barWidth,
              backgroundColor: accentColor,
            },
          ]}
        />
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statChip}>
          <View style={[styles.dot, { backgroundColor: COLORS.mastered }]} />
          <Text style={styles.statText}>Đã nhớ: {masteredCount}</Text>
        </View>

        <View style={styles.statChip}>
          <View style={[styles.dot, { backgroundColor: COLORS.review }]} />
          <Text style={styles.statText}>Cần ôn tập: {reviewCount}</Text>
        </View>

        <View style={styles.statChip}>
          <View style={[styles.dot, { backgroundColor: COLORS.inkMuted }]} />
          <Text style={styles.statText}>Chưa đánh giá: {remainingCount}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.9,
    color: COLORS.inkMuted,
  },
  counter: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.ink,
    marginTop: 2,
  },
  rightBadges: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  percentPill: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  percentText: {
    fontSize: 12.5,
    fontWeight: '800',
  },
  track: {
    height: 9,
    backgroundColor: COLORS.surfaceSoft,
    borderRadius: 999,
    overflow: 'hidden',
    marginTop: 10,
  },
  fill: {
    height: '100%',
    borderRadius: 999,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    flexWrap: 'wrap',
    gap: 8,
  },
  statChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  statText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
});
