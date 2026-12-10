import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, SHADOWS } from '../styles/theme';

/**
 * Thẻ điểm đến du lịch sử dụng ảnh chụp chân thực,
 * hiển thị tên địa điểm, vùng miền, đánh giá sao và nút xem chi tiết.
 */
const PlaceCard = ({ place, isSaved, onPress, onToggleSave }) => {
  return (
    <TouchableOpacity
      style={[styles.card, SHADOWS.card]}
      activeOpacity={0.88}
      onPress={() => onPress(place)}
    >
      <View style={styles.imgWrap}>
        <Image source={place.image} style={styles.photo} resizeMode="cover" />
        <View style={styles.regionBadge}>
          <Text style={styles.regionText}>{place.region}</Text>
        </View>
        <View style={styles.ratingPill}>
          <Text style={styles.ratingText}>★ {place.rating}</Text>
        </View>
        {onToggleSave && (
          <TouchableOpacity
            style={styles.saveBtn}
            onPress={() => onToggleSave(place.id)}
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          >
            <Text
              style={[
                styles.saveIcon,
                { color: isSaved ? COLORS.sunset : COLORS.inkMuted },
              ]}
            >
              {isSaved ? '♥' : '♡'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {place.name}
          </Text>
          <Text style={styles.price}>{place.budget}</Text>
        </View>
        <Text style={styles.subtitle} numberOfLines={1}>
          📍 {place.province} · {place.bestTime}
        </Text>
        <Text style={styles.desc} numberOfLines={2}>
          {place.summary}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default PlaceCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 14,
  },
  imgWrap: {
    position: 'relative',
  },
  photo: {
    width: '100%',
    height: 175,
  },
  regionBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(15, 37, 55, 0.84)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  regionText: {
    color: '#FFFFFF',
    fontSize: 10.5,
    fontWeight: '800',
  },
  ratingPill: {
    position: 'absolute',
    bottom: 10,
    left: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  ratingText: {
    color: COLORS.gold,
    fontSize: 11,
    fontWeight: '900',
  },
  saveBtn: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveIcon: {
    fontSize: 16,
  },
  body: {
    padding: 14,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    color: COLORS.ink,
    fontSize: 16.5,
    fontWeight: '900',
    flex: 1,
  },
  price: {
    color: COLORS.sunset,
    fontSize: 13.5,
    fontWeight: '900',
  },
  subtitle: {
    color: COLORS.skyAccent,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 3,
  },
  desc: {
    color: COLORS.inkSecondary,
    fontSize: 12.5,
    lineHeight: 18,
    marginTop: 6,
  },
});
