import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { COLORS, SHADOWS } from '../styles/theme';

const StatCard = ({
  icon,
  label,
  value,
  subtext,
  badgeText,
  progress,
  accentColor = COLORS.emeraldDark,
  softBg = COLORS.emeraldSoft,
  featured = false,
}) => {
  const animWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (typeof progress !== 'number') return;
    Animated.timing(animWidth, {
      toValue: Math.max(0, Math.min(100, progress)),
      duration: 550,
      useNativeDriver: false,
    }).start();
  }, [progress, animWidth]);

  return (
    <View
      style={[
        styles.card,
        SHADOWS.card,
        featured ? styles.featuredCard : styles.normalCard,
      ]}
    >
      <View style={styles.topRow}>
        <View
          style={[
            styles.iconBox,
            {
              backgroundColor: featured
                ? 'rgba(200, 241, 105, 0.18)'
                : softBg,
            },
          ]}
        >
          <Text style={styles.icon}>{icon}</Text>
        </View>

        {badgeText ? (
          <View
            style={[
              styles.badge,
              {
                backgroundColor: featured
                  ? COLORS.limeAccent
                  : softBg,
              },
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                { color: featured ? COLORS.ink : accentColor },
              ]}
            >
              {badgeText}
            </Text>
          </View>
        ) : null}
      </View>

      <Text style={[styles.label, featured && { color: '#B7D5C8' }]}>
        {label}
      </Text>
      <Text style={[styles.value, featured && { color: '#FFFFFF' }]}>
        {value}
      </Text>
      <Text style={[styles.subtext, featured && { color: '#D1E7DD' }]}>
        {subtext}
      </Text>

      {typeof progress === 'number' && (
        <View
          style={[
            styles.track,
            {
              backgroundColor: featured
                ? 'rgba(255, 255, 255, 0.16)'
                : COLORS.surfaceMuted,
            },
          ]}
        >
          <Animated.View
            style={[
              styles.fill,
              {
                backgroundColor: featured ? COLORS.limeAccent : accentColor,
                width: animWidth.interpolate({
                  inputRange: [0, 100],
                  outputRange: ['0%', '100%'],
                }),
              },
            ]}
          />
        </View>
      )}
    </View>
  );
};

export default StatCard;

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
  },
  normalCard: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
  },
  featuredCard: {
    backgroundColor: COLORS.emeraldDark,
    borderColor: COLORS.emeraldMid,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 16,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
  },
  label: {
    color: COLORS.inkMuted,
    fontSize: 11.5,
    fontWeight: '700',
  },
  value: {
    color: COLORS.ink,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 2,
    letterSpacing: -0.4,
  },
  subtext: {
    color: COLORS.inkSecondary,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  track: {
    height: 6,
    borderRadius: 999,
    overflow: 'hidden',
    marginTop: 10,
  },
  fill: {
    height: '100%',
    borderRadius: 999,
  },
});
