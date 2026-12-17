import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TRAVELER_PROFILE } from '../data/destinations';
import { COLORS, SHADOWS } from '../styles/theme';

const TravelHeader = ({
  eyebrow = 'TRAVELLINGAPP · WANDERVIET',
  title = 'Khám phá Việt Nam',
  subtitle,
  onOpenDrawer,
  onPressRight,
  rightBadgeCount,
  showAvatar = true,
  backMode = false,
  onPressBack,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftGroup}>
        {backMode ? (
          <Pressable
            onPress={onPressBack}
            style={({ pressed }) => [
              styles.iconBtn,
              SHADOWS.card,
              pressed && styles.btnPressed,
            ]}
            accessibilityLabel="Quay lại"
          >
            <Ionicons name="arrow-back" size={20} color={COLORS.ink} />
          </Pressable>
        ) : (
          <Pressable
            onPress={onOpenDrawer}
            style={({ pressed }) => [
              styles.iconBtn,
              SHADOWS.card,
              pressed && styles.btnPressed,
            ]}
            accessibilityLabel="Mở menu điều hướng"
          >
            <Ionicons name="menu-outline" size={22} color={COLORS.ink} />
          </Pressable>
        )}

        <View style={styles.titleWrap}>
          <Text style={styles.eyebrow} numberOfLines={1}>
            {eyebrow}
          </Text>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>

      <View style={styles.rightGroup}>
        {typeof rightBadgeCount === 'number' ? (
          <Pressable
            onPress={onPressRight}
            style={({ pressed }) => [
              styles.favPill,
              SHADOWS.card,
              pressed && styles.btnPressed,
            ]}
          >
            <Ionicons name="heart" size={15} color={COLORS.heart} />
            <Text style={styles.favPillText}>{rightBadgeCount}</Text>
          </Pressable>
        ) : null}

        {showAvatar ? (
          <Pressable
            onPress={onPressRight}
            style={({ pressed }) => [
              styles.avatarWrap,
              SHADOWS.card,
              pressed && styles.btnPressed,
            ]}
          >
            <Image source={TRAVELER_PROFILE.avatar} style={styles.avatar} />
            <View style={styles.onlineDot} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 12,
  },
  leftGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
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
    marginRight: 12,
  },
  btnPressed: {
    transform: [{ scale: 0.94 }],
    opacity: 0.9,
  },
  titleWrap: {
    flex: 1,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.1,
    color: COLORS.primary,
    marginBottom: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.ink,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.inkMuted,
    marginTop: 1,
  },
  rightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  favPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
  },
  favPillText: {
    marginLeft: 4,
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.ink,
  },
  avatarWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: COLORS.primary,
    padding: 1.5,
    backgroundColor: COLORS.surface,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 18,
  },
  onlineDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: COLORS.success,
    borderWidth: 2,
    borderColor: COLORS.surface,
  },
});

export default TravelHeader;
