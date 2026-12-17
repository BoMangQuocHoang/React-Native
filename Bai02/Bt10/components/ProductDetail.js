import React, { useRef, useState } from 'react';
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS, formatCurrency } from '../styles/theme';

export default function ProductDetail({
  product,
  inCartCount = 0,
  onAddToCart,
  onBuyNow,
}) {
  const [selectedVariant, setSelectedVariant] = useState(
    (product.variants && product.variants[0]) || {
      name: 'Tiêu chuẩn',
      color: COLORS.obsidian,
    }
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const ctaScale = useRef(new Animated.Value(1)).current;

  const discountPercent = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  const handleAddPress = () => {
    Animated.sequence([
      Animated.spring(ctaScale, {
        toValue: 0.95,
        friction: 6,
        tension: 150,
        useNativeDriver: true,
      }),
      Animated.spring(ctaScale, {
        toValue: 1,
        friction: 5,
        tension: 120,
        useNativeDriver: true,
      }),
    ]).start();

    onAddToCart(product, quantity, selectedVariant);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.heroFrame}>
          <Image source={product.image} style={styles.heroImage} resizeMode="cover" />

          <View style={styles.heroBadges}>
            <View style={styles.categoryChip}>
              <Text style={styles.categoryChipText}>{product.categoryLabel}</Text>
            </View>
            {discountPercent > 0 && (
              <View style={styles.saveChip}>
                <Text style={styles.saveChipText}>Tiết kiệm {discountPercent}%</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.sheet}>
          <View style={styles.brandRatingRow}>
            <Text style={styles.brandText}>{product.brand}</Text>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={13} color={COLORS.amber} />
              <Text style={styles.ratingNumber}>{product.rating.toFixed(1)}</Text>
              <Text style={styles.reviewsCount}>({product.reviewsCount} đánh giá)</Text>
            </View>
          </View>

          <Text style={styles.title}>{product.name}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatCurrency(product.price)}</Text>
            {product.originalPrice && (
              <Text style={styles.originalPrice}>
                {formatCurrency(product.originalPrice)}
              </Text>
            )}
            <View style={styles.stockTag}>
              <View style={styles.stockDot} />
              <Text style={styles.stockText}>Còn {product.stock} sp</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionLabel}>Phiên bản màu sắc · {selectedVariant.name}</Text>
          <View style={styles.variantRow}>
            {(product.variants || []).map((variant) => {
              const active = variant.name === selectedVariant.name;
              return (
                <Pressable
                  key={variant.name}
                  onPress={() => setSelectedVariant(variant)}
                  style={[
                    styles.variantPill,
                    active && styles.variantPillActive,
                  ]}
                >
                  <View
                    style={[
                      styles.variantSwatch,
                      { backgroundColor: variant.color },
                    ]}
                  />
                  <Text
                    style={[
                      styles.variantName,
                      active && styles.variantNameActive,
                    ]}
                  >
                    {variant.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.sectionLabel}>Mô tả chi tiết</Text>
          <Text style={styles.description}>{product.description}</Text>

          <Text style={styles.sectionLabel}>Thông số nổi bật</Text>
          <View style={styles.specsGrid}>
            {(product.specs || []).map((spec) => (
              <View key={spec.label} style={styles.specCard}>
                <Text style={styles.specLabel}>{spec.label}</Text>
                <Text style={styles.specValue}>{spec.value}</Text>
              </View>
            ))}
          </View>

          <View style={styles.assuranceCard}>
            <View style={styles.assuranceItem}>
              <Ionicons name="shield-checkmark-outline" size={18} color={COLORS.emerald} />
              <Text style={styles.assuranceText}>Bảo hành chính hãng 24 tháng</Text>
            </View>
            <View style={styles.assuranceItem}>
              <Ionicons name="car-outline" size={18} color={COLORS.copper} />
              <Text style={styles.assuranceText}>Freeship toàn quốc từ 2.000.000 ₫</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, SHADOWS.floating]}>
        <View style={styles.qtyControl}>
          <Pressable
            onPress={() => setQuantity((q) => Math.max(1, q - 1))}
            style={styles.qtyBtn}
          >
            <Ionicons name="remove" size={16} color={COLORS.ink} />
          </Pressable>
          <Text style={styles.qtyText}>{quantity}</Text>
          <Pressable
            onPress={() => setQuantity((q) => Math.min(product.stock || 99, q + 1))}
            style={styles.qtyBtn}
          >
            <Ionicons name="add" size={16} color={COLORS.ink} />
          </Pressable>
        </View>

        <Animated.View style={[styles.ctaWrap, { transform: [{ scale: ctaScale }] }]}>
          <Pressable
            onPress={handleAddPress}
            style={[
              styles.addCartBtn,
              justAdded && styles.addCartBtnAdded,
            ]}
          >
            <Ionicons
              name={justAdded ? 'checkmark-circle' : 'bag-add-outline'}
              size={18}
              color={COLORS.white}
            />
            <Text style={styles.addCartBtnText}>
              {justAdded
                ? 'Đã thêm vào giỏ!'
                : `Thêm vào giỏ · ${formatCurrency(product.price * quantity)}`}
            </Text>
          </Pressable>
        </Animated.View>

        {inCartCount > 0 && (
          <Pressable onPress={onBuyNow} style={styles.goCartBtn}>
            <Ionicons name="arrow-forward" size={18} color={COLORS.obsidian} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  scrollContent: {
    paddingBottom: 112,
  },
  heroFrame: {
    height: 310,
    backgroundColor: COLORS.surfaceSoft,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroBadges: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryChip: {
    backgroundColor: 'rgba(17, 19, 24, 0.78)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  categoryChipText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  saveChip: {
    backgroundColor: COLORS.copper,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  saveChipText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
  },
  sheet: {
    marginTop: -16,
    backgroundColor: COLORS.canvas,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 20,
  },
  brandRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    color: COLORS.copper,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  ratingNumber: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.ink,
  },
  reviewsCount: {
    fontSize: 11,
    color: COLORS.inkSecondary,
  },
  title: {
    fontSize: 23,
    fontWeight: '800',
    color: COLORS.ink,
    marginTop: 8,
    lineHeight: 30,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10,
  },
  price: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.obsidian,
  },
  originalPrice: {
    fontSize: 14,
    color: COLORS.inkMuted,
    textDecorationLine: 'line-through',
  },
  stockTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginLeft: 'auto',
    backgroundColor: COLORS.emeraldSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  stockDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.emerald,
  },
  stockText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.emerald,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 16,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.ink,
    marginBottom: 10,
  },
  variantRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  variantPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
  },
  variantPillActive: {
    borderColor: COLORS.obsidian,
    backgroundColor: COLORS.surfaceSoft,
  },
  variantSwatch: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: 'rgba(17, 19, 24, 0.18)',
  },
  variantName: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  variantNameActive: {
    color: COLORS.obsidian,
    fontWeight: '800',
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.inkSecondary,
    marginBottom: 18,
  },
  specsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 18,
  },
  specCard: {
    width: '48%',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 12,
  },
  specLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.inkMuted,
    marginBottom: 3,
  },
  specValue: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.ink,
  },
  assuranceCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 14,
    gap: 10,
  },
  assuranceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  assuranceText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.ink,
  },
  bottomBar: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 14,
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceSoft,
    borderRadius: 12,
    paddingHorizontal: 4,
    height: 44,
  },
  qtyBtn: {
    width: 30,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    minWidth: 22,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.ink,
  },
  ctaWrap: {
    flex: 1,
  },
  addCartBtn: {
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.obsidian,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 12,
  },
  addCartBtnAdded: {
    backgroundColor: COLORS.emerald,
  },
  addCartBtnText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '800',
  },
  goCartBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.copperSoft,
    borderWidth: 1,
    borderColor: COLORS.copperBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
