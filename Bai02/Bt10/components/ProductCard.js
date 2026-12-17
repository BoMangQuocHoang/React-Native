import React, { useRef } from 'react';
import {
  Animated,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { selectCartItemCountByProduct } from '../store/cartSlice';
import { COLORS, SHADOWS, formatCurrency } from '../styles/theme';

export default function ProductCard({ product, onPress, onQuickAdd }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const inCartCount = useSelector(selectCartItemCountByProduct(product.id));

  const discountPercent = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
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

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale: scaleAnim }] }]}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.card, SHADOWS.card]}
      >
        <View style={styles.imageContainer}>
          <Image source={product.image} style={styles.image} resizeMode="cover" />

          <View style={styles.topOverlay}>
            <View style={styles.badgePill}>
              <Text style={styles.badgeText}>{product.badge}</Text>
            </View>
            {discountPercent > 0 && (
              <View style={styles.discountPill}>
                <Text style={styles.discountText}>-{discountPercent}%</Text>
              </View>
            )}
          </View>

          {inCartCount > 0 && (
            <View style={styles.inCartPill}>
              <Ionicons name="checkmark-circle" size={12} color={COLORS.white} />
              <Text style={styles.inCartText}>Trong giỏ: {inCartCount}</Text>
            </View>
          )}
        </View>

        <View style={styles.body}>
          <View style={styles.metaRow}>
            <Text style={styles.brand} numberOfLines={1}>
              {product.brand}
            </Text>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={11} color={COLORS.amber} />
              <Text style={styles.ratingText}>{product.rating.toFixed(1)}</Text>
            </View>
          </View>

          <Text style={styles.title} numberOfLines={2}>
            {product.name}
          </Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            {product.shortTag}
          </Text>

          <View style={styles.swatchesRow}>
            {(product.variants || []).slice(0, 3).map((variant) => (
              <View
                key={variant.name}
                style={[styles.swatchDot, { backgroundColor: variant.color }]}
              />
            ))}
          </View>

          <View style={styles.footerRow}>
            <View style={styles.priceBlock}>
              <Text style={styles.price}>{formatCurrency(product.price)}</Text>
              {product.originalPrice && (
                <Text style={styles.originalPrice}>
                  {formatCurrency(product.originalPrice)}
                </Text>
              )}
            </View>

            <Pressable
              onPress={(e) => {
                e.stopPropagation();
                onQuickAdd(product);
              }}
              style={({ pressed }) => [
                styles.addButton,
                inCartCount > 0 && styles.addButtonActive,
                pressed && styles.addButtonPressed,
              ]}
              accessibilityLabel={`Thêm ${product.name} vào giỏ`}
            >
              <Ionicons
                name={inCartCount > 0 ? 'bag-add' : 'add'}
                size={18}
                color={COLORS.white}
              />
            </Pressable>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  imageContainer: {
    height: 152,
    backgroundColor: COLORS.surfaceSoft,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  topOverlay: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badgePill: {
    backgroundColor: 'rgba(17, 19, 24, 0.78)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '700',
  },
  discountPill: {
    backgroundColor: COLORS.copper,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 999,
  },
  discountText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '800',
  },
  inCartPill: {
    position: 'absolute',
    bottom: 8,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.emerald,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  inCartText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '700',
  },
  body: {
    padding: 12,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  brand: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.7,
    color: COLORS.inkMuted,
    flex: 1,
    marginRight: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: COLORS.surfaceSoft,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 999,
  },
  ratingText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.ink,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.ink,
    lineHeight: 19,
    minHeight: 38,
  },
  subtitle: {
    fontSize: 11,
    color: COLORS.inkSecondary,
    marginTop: 2,
  },
  swatchesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 8,
    marginBottom: 10,
  },
  swatchDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(17, 19, 24, 0.16)',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 6,
  },
  priceBlock: {
    flex: 1,
  },
  price: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.obsidian,
  },
  originalPrice: {
    fontSize: 11,
    color: COLORS.inkMuted,
    textDecorationLine: 'line-through',
    marginTop: 1,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: COLORS.obsidian,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonActive: {
    backgroundColor: COLORS.copper,
  },
  addButtonPressed: {
    transform: [{ scale: 0.92 }],
  },
});
