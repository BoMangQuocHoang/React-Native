import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../styles/theme';

const DestinationCard = ({
  destination,
  isFavorite,
  onPress,
  onToggleFavorite,
  priceText,
}) => {
  return (
    <Pressable
      onPress={() => onPress && onPress(destination)}
      style={({ pressed }) => [
        styles.card,
        SHADOWS.card,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.imageContainer}>
        <Image
          source={destination.image}
          style={styles.image}
          resizeMode="cover"
        />

        <View style={styles.topOverlay}>
          <View style={styles.badgePill}>
            <Ionicons name="sparkles" size={11} color="#FDE68A" />
            <Text style={styles.badgeText}>{destination.badge}</Text>
          </View>

          <Pressable
            onPress={() => onToggleFavorite && onToggleFavorite(destination.id)}
            hitSlop={8}
            style={({ pressed }) => [
              styles.heartBtn,
              isFavorite && styles.heartBtnActive,
              pressed && styles.heartPressed,
            ]}
            accessibilityLabel={
              isFavorite ? 'Bỏ khỏi danh sách yêu thích' : 'Thêm vào yêu thích'
            }
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={18}
              color={isFavorite ? COLORS.heart : '#FFFFFF'}
            />
          </Pressable>
        </View>

        <View style={styles.bottomOverlay}>
          <View style={styles.ratingPill}>
            <Ionicons name="star" size={12} color="#FBBF24" />
            <Text style={styles.ratingText}>
              {destination.rating} ({destination.reviews})
            </Text>
          </View>

          <View style={styles.weatherPill}>
            <Ionicons name="partly-sunny-outline" size={12} color="#FFFFFF" />
            <Text style={styles.weatherText}>{destination.weather}</Text>
          </View>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.metaTopRow}>
          <View style={styles.categoryChip}>
            <Text style={styles.categoryText}>{destination.category}</Text>
          </View>
          <View style={styles.locationRow}>
            <Ionicons name="location-sharp" size={13} color={COLORS.accent} />
            <Text style={styles.locationText} numberOfLines={1}>
              {destination.location}
            </Text>
          </View>
        </View>

        <Text style={styles.title} numberOfLines={1}>
          {destination.name}
        </Text>
        <Text style={styles.subtitle} numberOfLines={2}>
          {destination.summary}
        </Text>

        <View style={styles.divider} />

        <View style={styles.footerRow}>
          <View style={styles.priceGroup}>
            <View style={styles.durationPill}>
              <Ionicons name="time-outline" size={12} color={COLORS.inkSecondary} />
              <Text style={styles.durationText}>{destination.duration}</Text>
            </View>
            <View>
              <Text style={styles.priceLabel}>Chi phí gợi ý</Text>
              <Text style={styles.priceValue}>
                {priceText || destination.priceLabel}
              </Text>
            </View>
          </View>

          <View style={styles.detailCta}>
            <Text style={styles.detailCtaText}>Khám phá</Text>
            <Ionicons name="arrow-forward" size={13} color="#FFFFFF" />
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 18,
    overflow: 'hidden',
  },
  cardPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.96,
  },
  imageContainer: {
    height: 196,
    width: '100%',
    position: 'relative',
    backgroundColor: COLORS.surfaceMuted,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  topOverlay: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(17, 28, 27, 0.72)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 5,
  },
  heartBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(17, 28, 27, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  heartBtnActive: {
    backgroundColor: '#FFFFFF',
    borderColor: COLORS.heartBorder,
  },
  heartPressed: {
    transform: [{ scale: 0.88 }],
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(17, 28, 27, 0.78)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 4,
  },
  weatherPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(11, 110, 104, 0.85)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  weatherText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 4,
  },
  body: {
    padding: 15,
  },
  metaTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  categoryChip: {
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primary,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
    marginLeft: 10,
  },
  locationText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkSecondary,
    marginLeft: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.ink,
    letterSpacing: -0.2,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.inkSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 12,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  durationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 6,
    marginRight: 10,
  },
  durationText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkSecondary,
    marginLeft: 4,
  },
  priceLabel: {
    fontSize: 10,
    color: COLORS.inkMuted,
    fontWeight: '600',
  },
  priceValue: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.primary,
  },
  detailCta: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.ink,
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },
  detailCtaText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginRight: 5,
  },
});

export default DestinationCard;
