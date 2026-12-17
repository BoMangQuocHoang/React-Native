import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, SHADOWS } from '../styles/theme';

const ServiceCard = ({ service, onPress }) => {
  return (
    <Pressable
      onPress={() => onPress && onPress(service)}
      style={({ pressed }) => [
        styles.card,
        SHADOWS.card,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.thumbWrap}>
        <Image
          source={service.image}
          style={styles.thumb}
          resizeMode="cover"
        />
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>★ {service.rating}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.topMetaRow}>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryText}>{service.category}</Text>
          </View>
          {service.badge ? (
            <Text style={styles.badgeText}>{service.badge}</Text>
          ) : null}
        </View>

        <Text style={styles.name} numberOfLines={2}>
          {service.name}
        </Text>

        <Text style={styles.summary} numberOfLines={2}>
          {service.summary}
        </Text>

        <View style={styles.footerRow}>
          <View style={styles.durationPriceWrap}>
            <View style={styles.durationPill}>
              <Text style={styles.durationText}>⏱ {service.duration}</Text>
            </View>
            <Text style={styles.priceText}>{service.priceLabel}</Text>
          </View>

          <View style={styles.ctaPill}>
            <Text style={styles.ctaText}>Chi tiết →</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default ServiceCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  cardPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.985 }],
  },
  thumbWrap: {
    position: 'relative',
    width: '100%',
    height: 168,
    backgroundColor: COLORS.surfaceMuted,
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  ratingBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(20, 34, 30, 0.82)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  ratingText: {
    color: '#FDE68A',
    fontSize: 12,
    fontWeight: '800',
  },
  body: {
    padding: 14,
  },
  topMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  categoryPill: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.gold,
  },
  name: {
    fontSize: 17,
    fontWeight: '900',
    color: COLORS.ink,
    lineHeight: 22,
  },
  summary: {
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.inkSecondary,
    marginTop: 4,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 11,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceMuted,
  },
  durationPriceWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  durationPill: {
    backgroundColor: COLORS.canvas,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  durationText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  priceText: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.primary,
  },
  ctaPill: {
    backgroundColor: COLORS.ink,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  ctaText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
