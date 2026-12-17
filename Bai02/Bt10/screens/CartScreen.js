import React from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import CartBadge from '../components/CartBadge';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';
import {
  applyPromoCode,
  clearCart,
  clearPromoCode,
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
  selectCartItems,
  selectCartTotals,
} from '../store/cartSlice';
import { COLORS, SHADOWS } from '../styles/theme';

export default function CartScreen({ navigation }) {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totals = useSelector(selectCartTotals);

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={[styles.backBtn, SHADOWS.card]}
        >
          <Ionicons name="arrow-back" size={20} color={COLORS.obsidian} />
        </Pressable>

        <View style={styles.titleBlock}>
          <Text style={styles.headerTitle}>Giỏ hàng của bạn</Text>
          <Text style={styles.headerSub}>
            {totals.totalQuantity > 0
              ? `${totals.totalQuantity} sản phẩm · Đồng bộ Redux`
              : 'Chưa có sản phẩm nào'}
          </Text>
        </View>

        {items.length > 0 ? (
          <Pressable
            onPress={() => dispatch(clearCart())}
            style={styles.clearBtn}
          >
            <Text style={styles.clearBtnText}>Xóa hết</Text>
          </Pressable>
        ) : (
          <CartBadge onPress={() => {}} />
        )}
      </View>

      {items.length === 0 ? (
        <View style={styles.emptyWrap}>
          <View style={styles.emptyIconCircle}>
            <Ionicons name="bag-handle-outline" size={44} color={COLORS.copper} />
          </View>
          <Text style={styles.emptyTitle}>Giỏ hàng đang trống</Text>
          <Text style={styles.emptySub}>
            Hãy chọn những sản phẩm công nghệ & phong cách sống yêu thích để trải nghiệm quản lý giỏ hàng Redux.
          </Text>
          <Pressable
            onPress={() => navigation.navigate('ProductList')}
            style={[styles.exploreBtn, SHADOWS.elevated]}
          >
            <Ionicons name="sparkles-outline" size={18} color={COLORS.white} />
            <Text style={styles.exploreBtnText}>Khám phá sản phẩm ngay</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.key}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          renderItem={({ item }) => (
            <CartItem
              item={item}
              onIncrement={(key) => dispatch(incrementQuantity(key))}
              onDecrement={(key) => dispatch(decrementQuantity(key))}
              onRemove={(key) => dispatch(removeFromCart(key))}
              onPressProduct={() =>
                navigation.navigate('ProductDetail', {
                  productId: item.productId,
                })
              }
            />
          )}
          ListFooterComponent={
            <View style={styles.summaryWrap}>
              <CartSummary
                totals={totals}
                onApplyPromo={(code) => dispatch(applyPromoCode(code))}
                onClearPromo={() => dispatch(clearPromoCode())}
                onCheckout={() => navigation.navigate('Checkout')}
              />
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 12,
    gap: 12,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.ink,
  },
  headerSub: {
    fontSize: 12,
    color: COLORS.inkSecondary,
    marginTop: 1,
  },
  clearBtn: {
    backgroundColor: COLORS.dangerSoft,
    borderWidth: 1,
    borderColor: COLORS.dangerBorder,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  clearBtnText: {
    color: COLORS.danger,
    fontSize: 12,
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: 14,
    paddingTop: 4,
    paddingBottom: 28,
  },
  summaryWrap: {
    marginTop: 16,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emptyIconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: COLORS.copperSoft,
    borderWidth: 1,
    borderColor: COLORS.copperBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.ink,
    marginBottom: 8,
  },
  emptySub: {
    fontSize: 14,
    color: COLORS.inkSecondary,
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 22,
  },
  exploreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.obsidian,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 15,
  },
  exploreBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '800',
  },
});
