import React, { useState } from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { formatPrice } from '../data/products';
import { COLORS, SHADOWS } from '../styles/theme';

const CartModal = ({
  visible,
  items,
  totalPrice,
  onClose,
  onIncrease,
  onDecrease,
  onClearCart,
}) => {
  const [ordered, setOrdered] = useState(false);

  const handleCheckout = () => {
    setOrdered(true);
    setTimeout(() => {
      onClearCart();
      setOrdered(false);
      onClose();
    }, 1100);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.topBar}>
            <Text style={styles.headerTitle}>
              🛒 Giỏ hàng ({items.length} món)
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.closeText}>Đóng</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
            {ordered ? (
              <View style={styles.successBox}>
                <Text style={styles.successIcon}>✅</Text>
                <Text style={styles.successTitle}>Đặt đồ uống thành công!</Text>
                <Text style={styles.successSub}>
                  Đơn hàng của bạn đang được quầy Kafé Atelier pha chế.
                </Text>
              </View>
            ) : items.length === 0 ? (
              <View style={styles.emptyBox}>
                <Text style={styles.emptyText}>
                  Giỏ hàng đang trống. Hãy chọn thêm thức uống yêu thích nhé!
                </Text>
              </View>
            ) : (
              items.map(({ product, quantity }) => (
                <View key={product.id} style={[styles.row, SHADOWS.card]}>
                  <Image
                    source={product.image}
                    style={styles.thumb}
                    resizeMode="cover"
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.name} numberOfLines={1}>
                      {product.name}
                    </Text>
                    <Text style={styles.price}>
                      {formatPrice(product.price * quantity)}
                    </Text>
                  </View>
                  <View style={styles.qtyWrap}>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => onDecrease(product.id)}
                    >
                      <Text style={styles.qtyBtnText}>−</Text>
                    </TouchableOpacity>
                    <Text style={styles.qtyText}>{quantity}</Text>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => onIncrease(product)}
                    >
                      <Text style={styles.qtyBtnText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}
          </ScrollView>

          {items.length > 0 && !ordered && (
            <View style={styles.footer}>
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Tổng thanh toán</Text>
                <Text style={styles.totalValue}>{formatPrice(totalPrice)}</Text>
              </View>
              <TouchableOpacity
                style={styles.checkoutBtn}
                onPress={handleCheckout}
              >
                <Text style={styles.checkoutText}>Đặt món ngay</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

export default CartModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(33, 21, 16, 0.58)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: COLORS.canvas,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    maxHeight: '82%',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    color: COLORS.ink,
    fontSize: 17,
    fontWeight: '900',
  },
  closeText: {
    color: COLORS.terracotta,
    fontSize: 14,
    fontWeight: '800',
  },
  list: {
    padding: 16,
  },
  emptyBox: {
    paddingVertical: 36,
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.inkMuted,
    fontSize: 13.5,
    textAlign: 'center',
  },
  successBox: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  successIcon: {
    fontSize: 36,
    marginBottom: 8,
  },
  successTitle: {
    color: COLORS.matcha,
    fontSize: 17,
    fontWeight: '900',
  },
  successSub: {
    color: COLORS.inkSecondary,
    fontSize: 13,
    marginTop: 4,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
  },
  thumb: {
    width: 52,
    height: 52,
    borderRadius: 12,
  },
  name: {
    color: COLORS.ink,
    fontSize: 14,
    fontWeight: '800',
  },
  price: {
    color: COLORS.terracotta,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 2,
  },
  qtyWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  qtyBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.espresso,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },
  qtyText: {
    color: COLORS.ink,
    fontSize: 14,
    fontWeight: '900',
  },
  footer: {
    backgroundColor: COLORS.surface,
    padding: 18,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  totalLabel: {
    color: COLORS.inkSecondary,
    fontSize: 14,
    fontWeight: '700',
  },
  totalValue: {
    color: COLORS.espresso,
    fontSize: 18,
    fontWeight: '900',
  },
  checkoutBtn: {
    backgroundColor: COLORS.espresso,
    borderRadius: 15,
    paddingVertical: 13,
    alignItems: 'center',
  },
  checkoutText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '900',
  },
});
