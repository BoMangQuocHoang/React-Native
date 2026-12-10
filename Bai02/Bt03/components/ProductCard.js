import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatPrice } from '../data/products';
import { COLORS, SHADOWS } from '../styles/theme';

/**
 * Component ProductCard tái sử dụng nhận toàn bộ dữ liệu sản phẩm và hành động qua props.
 * Hỗ trợ 2 kiểu bố cục: 'list' (ngang) và 'grid' (lưới 2 cột).
 */
const ProductCard = ({
  product,
  layout = 'list',
  quantity = 0,
  isFavorite = false,
  onPress,
  onAddToCart,
  onDecreaseCart,
  onToggleFavorite,
}) => {
  const isGrid = layout === 'grid';

  return (
    <TouchableOpacity
      style={[
        isGrid ? styles.gridCard : styles.listCard,
        SHADOWS.card,
        quantity > 0 && styles.cardSelected,
      ]}
      activeOpacity={0.88}
      onPress={() => onPress(product)}
    >
      {/* Khung hình ảnh sản phẩm + badge nổi */}
      <View style={isGrid ? styles.gridImgWrap : styles.listImgWrap}>
        <Image
          source={product.image}
          style={isGrid ? styles.gridImg : styles.listImg}
          resizeMode="cover"
        />
        {product.badge ? (
          <View style={styles.badgePill}>
            <Text style={styles.badgeText}>{product.badge}</Text>
          </View>
        ) : null}
        <TouchableOpacity
          style={styles.heartBtn}
          onPress={() => onToggleFavorite(product.id)}
          hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
        >
          <Text
            style={[
              styles.heartIcon,
              { color: isFavorite ? COLORS.rose : COLORS.inkMuted },
            ]}
          >
            {isFavorite ? '♥' : '♡'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Nội dung tên, mô tả, giá và nút thêm giỏ hàng */}
      <View style={styles.infoCol}>
        <View style={styles.metaRow}>
          <Text style={styles.categoryText}>{product.category}</Text>
          <Text style={styles.ratingText}>★ {product.rating}</Text>
        </View>

        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {product.description}
        </Text>

        <View style={styles.footerRow}>
          <View>
            <Text style={styles.price}>{formatPrice(product.price)}</Text>
            {product.originalPrice ? (
              <Text style={styles.oldPrice}>
                {formatPrice(product.originalPrice)}
              </Text>
            ) : null}
          </View>

          {quantity > 0 ? (
            <View style={styles.qtyControl}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => onDecreaseCart(product.id)}
              >
                <Text style={styles.qtyBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.qtyNum}>{quantity}</Text>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => onAddToCart(product)}
              >
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => onAddToCart(product)}
            >
              <Text style={styles.addBtnText}>+ Thêm</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  listCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 11,
    marginBottom: 12,
    borderWidth: 1.2,
    borderColor: COLORS.border,
    gap: 12,
    alignItems: 'center',
  },
  gridCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1.2,
    borderColor: COLORS.border,
  },
  cardSelected: {
    borderColor: COLORS.terracotta,
  },
  listImgWrap: {
    position: 'relative',
  },
  gridImgWrap: {
    position: 'relative',
    marginBottom: 8,
  },
  listImg: {
    width: 96,
    height: 110,
    borderRadius: 15,
  },
  gridImg: {
    width: '100%',
    height: 138,
    borderRadius: 15,
  },
  badgePill: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: COLORS.espresso,
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    borderRadius: 999,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
  heartBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartIcon: {
    fontSize: 14,
  },
  infoCol: {
    flex: 1,
    justifyContent: 'space-between',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 3,
  },
  categoryText: {
    color: COLORS.terracotta,
    fontSize: 10.5,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  ratingText: {
    color: COLORS.gold,
    fontSize: 11,
    fontWeight: '800',
  },
  name: {
    color: COLORS.ink,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: -0.2,
  },
  description: {
    color: COLORS.inkSecondary,
    fontSize: 11.5,
    lineHeight: 16.5,
    marginTop: 3,
    marginBottom: 10,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  price: {
    color: COLORS.espresso,
    fontSize: 15,
    fontWeight: '900',
  },
  oldPrice: {
    color: COLORS.inkMuted,
    fontSize: 10.5,
    textDecorationLine: 'line-through',
  },
  addBtn: {
    backgroundColor: COLORS.espresso,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  addBtnText: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: '800',
  },
  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.terracottaSoft,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.terracotta,
    paddingHorizontal: 4,
    paddingVertical: 2,
    gap: 6,
  },
  qtyBtn: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
    lineHeight: 15,
  },
  qtyNum: {
    color: COLORS.espresso,
    fontSize: 12.5,
    fontWeight: '900',
  },
});
