import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../styles/theme';

const FavoriteCard = ({ destination, onPress, onRemove, priceText }) => {
  return (
    <Pressable
      onPress={() => onPress && onPress(destination)}
      style={({ pressed }) => [
        styles.card,
        SHADOWS.card,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.thumbWrap}>
        <Image
          source={destination.image}
          style={styles.thumb}
          resizeMode="cover"
        />
        <View style={styles.ratingTag}>
          <Ionicons name="star" size={10} color="#FBBF24" />
          <Text style={styles.ratingText}>{destination.rating}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryText}>{destination.category}</Text>
          </View>

          <Pressable
            onPress={() => onRemove && onRemove(destination.id)}
            hitSlop={8}
            style={({ pressed }) => [
              styles.removeBtn,
              pressed && styles.removeBtnPressed,
            ]}
            accessibilityLabel="Xóa khỏi yêu thích"
          >
            <Ionicons name="heart" size={16} color={COLORS.heart} />
            <Text style={styles.removeText}>Bỏ thích</Text>
          </Pressable>
        </View>

        <Text style={styles.title} numberOfLines={1}>
          {destination.name}
        </Text>

        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={13} color={COLORS.inkMuted} />
          <Text style={styles.locationText} numberOfLines={1}>
            {destination.location} · {destination.duration}
          </Text>
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>{priceText || destination.priceLabel}</Text>
          <View style={styles.openPill}>
            <Text style={styles.openText}>Chi tiết</Text>
            <Ionicons name="chevron-forward" size={13} color={COLORS.primary} />
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 11,
    marginBottom: 14,
  },
  cardPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.95,
  },
  thumbWrap: {
    width: 106,
    height: 116,
    borderRadius: 15,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: COLORS.surfaceMuted,
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  ratingTag: {
    position: 'absolute',
    left: 7,
    bottom: 7,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(17, 28, 27, 0.8)',
    borderRadius: 999,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    marginLeft: 3,
  },
  content: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryPill: {
    backgroundColor: COLORS.accentSoft,
    borderWidth: 1,
    borderColor: COLORS.accentBorder,
    borderRadius: 7,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.accent,
  },
  removeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.heartSoft,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  removeBtnPressed: {
    transform: [{ scale: 0.92 }],
  },
  removeText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.heart,
    marginLeft: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.ink,
    marginTop: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  locationText: {
    fontSize: 12,
    color: COLORS.inkMuted,
    marginLeft: 4,
    flex: 1,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  price: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.primary,
  },
  openPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primarySoft,
    borderRadius: 9,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  openText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primary,
    marginRight: 2,
  },
});

export default FavoriteCard;
