import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import CartBadge from '../components/CartBadge';
import ProductDetail from '../components/ProductDetail';
import { PRODUCTS } from '../data/productsData';
import { addToCart, selectCartItemCountByProduct } from '../store/cartSlice';
import { COLORS, SHADOWS } from '../styles/theme';

export default function ProductDetailScreen({ route, navigation }) {
  const { productId } = route.params || {};
  const dispatch = useDispatch();

  const product = useMemo(
    () => PRODUCTS.find((item) => item.id === productId) || PRODUCTS[0],
    [productId]
  );

  const inCartCount = useSelector(selectCartItemCountByProduct(product.id));

  const handleAddToCart = (selectedProduct, quantity, selectedVariant) => {
    dispatch(
      addToCart({
        product: selectedProduct,
        quantity,
        selectedVariant,
      })
    );
  };

  return (
    <View style={styles.screen}>
      {/* Floating Header */}
      <View style={styles.topHeader}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={[styles.iconBtn, SHADOWS.card]}
        >
          <Ionicons name="arrow-back" size={20} color={COLORS.obsidian} />
        </Pressable>

        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            Chi tiết sản phẩm
          </Text>
        </View>

        <CartBadge onPress={() => navigation.navigate('Cart')} />
      </View>

      <ProductDetail
        product={product}
        inCartCount={inCartCount}
        onAddToCart={handleAddToCart}
        onBuyNow={() => navigation.navigate('Cart')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  topHeader: {
    position: 'absolute',
    top: 12,
    left: 14,
    right: 14,
    zIndex: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  headerTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.ink,
  },
});
