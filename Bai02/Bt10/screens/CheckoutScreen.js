import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import CartSummary from '../components/CartSummary';
import {
  placeOrder,
  selectCartItems,
  selectCartTotals,
  selectLastOrder,
} from '../store/cartSlice';
import { COLORS, SHADOWS, formatCurrency } from '../styles/theme';

const PAYMENT_METHODS = [
  {
    id: 'cod',
    label: 'Thanh toán khi nhận hàng (COD)',
    sub: 'Kiểm tra hàng trước khi thanh toán',
    icon: 'cash-outline',
  },
  {
    id: 'momo',
    label: 'Ví điện tử MoMo / ZaloPay',
    sub: 'Xác thực tức thì · Giảm thêm phí giao dịch',
    icon: 'wallet-outline',
  },
  {
    id: 'card',
    label: 'Thẻ tín dụng / Ghi nợ Visa',
    sub: 'Bảo mật chuẩn 3D-Secure',
    icon: 'card-outline',
  },
];

export default function CheckoutScreen({ navigation }) {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totals = useSelector(selectCartTotals);
  const lastOrder = useSelector(selectLastOrder);

  const [customerName, setCustomerName] = useState('Bo Mang Quốc Hoàng');
  const [phone, setPhone] = useState('0908 123 456');
  const [address, setAddress] = useState(
    '215 Điện Biên Phủ, Quận Bình Thạnh, TP.HCM'
  );
  const [note, setNote] = useState('Giao giờ hành chính, gọi trước 15 phút');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [formError, setFormError] = useState('');
  const [orderCompleted, setOrderCompleted] = useState(false);

  const successScale = useRef(new Animated.Value(0.6)).current;
  const successFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (orderCompleted) {
      successScale.setValue(0.6);
      successFade.setValue(0);
      Animated.parallel([
        Animated.spring(successScale, {
          toValue: 1,
          friction: 5,
          tension: 75,
          useNativeDriver: true,
        }),
        Animated.timing(successFade, {
          toValue: 1,
          duration: 360,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [orderCompleted, successScale, successFade]);

  const handleConfirmOrder = () => {
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('Vui lòng nhập đầy đủ Họ tên, Số điện thoại và Địa chỉ.');
      return;
    }
    setFormError('');
    dispatch(
      placeOrder({
        customerName: customerName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        paymentMethod,
        note: note.trim(),
      })
    );
    setOrderCompleted(true);
  };

  if (orderCompleted && lastOrder) {
    const methodObj =
      PAYMENT_METHODS.find((m) => m.id === lastOrder.paymentMethod) ||
      PAYMENT_METHODS[0];

    return (
      <View style={styles.screen}>
        <ScrollView
          contentContainerStyle={styles.successContainer}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            style={[
              styles.successCard,
              SHADOWS.elevated,
              {
                opacity: successFade,
                transform: [{ scale: successScale }],
              },
            ]}
          >
            <View style={styles.successBadgeCircle}>
              <Ionicons name="checkmark" size={44} color={COLORS.white} />
            </View>

            <Text style={styles.successEyebrow}>ĐẶT HÀNG THÀNH CÔNG</Text>
            <Text style={styles.successTitle}>
              Cảm ơn {lastOrder.customerName}!
            </Text>
            <Text style={styles.successSubtitle}>
              Đơn hàng <Text style={styles.orderCodeBold}>{lastOrder.orderCode}</Text> đã được ghi nhận và giỏ hàng Redux đã được làm mới tự động.
            </Text>

            <View style={styles.receiptBox}>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>Mã đơn hàng</Text>
                <Text style={styles.receiptValue}>{lastOrder.orderCode}</Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>Số lượng</Text>
                <Text style={styles.receiptValue}>
                  {lastOrder.totalItems} sản phẩm
                </Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>Thanh toán</Text>
                <Text style={styles.receiptValue}>{methodObj.label}</Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>Giao tới</Text>
                <Text style={[styles.receiptValue, { flex: 1, textAlign: 'right' }]} numberOfLines={2}>
                  {lastOrder.address}
                </Text>
              </View>
              <View style={styles.receiptDivider} />
              <View style={styles.receiptRow}>
                <Text style={styles.receiptTotalLabel}>Tổng đã thanh toán</Text>
                <Text style={styles.receiptTotalValue}>
                  {formatCurrency(lastOrder.grandTotal)}
                </Text>
              </View>
            </View>

            <Pressable
              onPress={() =>
                navigation.reset({
                  index: 0,
                  routes: [{ name: 'ProductList' }],
                })
              }
              style={styles.continueBtn}
            >
              <Ionicons name="storefront-outline" size={18} color={COLORS.white} />
              <Text style={styles.continueBtnText}>Tiếp tục mua sắm</Text>
            </Pressable>
          </Animated.View>
        </ScrollView>
      </View>
    );
  }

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
          <Text style={styles.headerTitle}>Thanh toán đơn hàng</Text>
          <Text style={styles.headerSub}>
            Xác nhận địa chỉ & phương thức thanh toán
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Shipping Info Card */}
        <View style={[styles.sectionCard, SHADOWS.card]}>
          <View style={styles.sectionTitleRow}>
            <Ionicons name="location-outline" size={18} color={COLORS.copper} />
            <Text style={styles.sectionTitle}>Thông tin người nhận</Text>
          </View>

          <Text style={styles.inputLabel}>Họ và tên</Text>
          <TextInput
            value={customerName}
            onChangeText={setCustomerName}
            placeholder="Nhập họ và tên"
            placeholderTextColor={COLORS.inkMuted}
            style={styles.input}
          />

          <Text style={styles.inputLabel}>Số điện thoại</Text>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="Nhập số điện thoại"
            keyboardType="phone-pad"
            placeholderTextColor={COLORS.inkMuted}
            style={styles.input}
          />

          <Text style={styles.inputLabel}>Địa chỉ nhận hàng</Text>
          <TextInput
            value={address}
            onChangeText={setAddress}
            placeholder="Số nhà, đường, quận/huyện..."
            placeholderTextColor={COLORS.inkMuted}
            style={styles.input}
          />

          <Text style={styles.inputLabel}>Ghi chú giao hàng (tùy chọn)</Text>
          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="Ghi chú cho đơn vị vận chuyển..."
            placeholderTextColor={COLORS.inkMuted}
            style={styles.input}
          />

          {!!formError && <Text style={styles.errorText}>{formError}</Text>}
        </View>

        {/* Payment Method Card */}
        <View style={[styles.sectionCard, SHADOWS.card]}>
          <View style={styles.sectionTitleRow}>
            <Ionicons name="wallet-outline" size={18} color={COLORS.copper} />
            <Text style={styles.sectionTitle}>Phương thức thanh toán</Text>
          </View>

          <View style={styles.methodsList}>
            {PAYMENT_METHODS.map((method) => {
              const active = method.id === paymentMethod;
              return (
                <Pressable
                  key={method.id}
                  onPress={() => setPaymentMethod(method.id)}
                  style={[
                    styles.methodRow,
                    active && styles.methodRowActive,
                  ]}
                >
                  <View
                    style={[
                      styles.methodIconBox,
                      active && styles.methodIconBoxActive,
                    ]}
                  >
                    <Ionicons
                      name={method.icon}
                      size={18}
                      color={active ? COLORS.white : COLORS.ink}
                    />
                  </View>
                  <View style={styles.methodInfo}>
                    <Text style={styles.methodLabel}>{method.label}</Text>
                    <Text style={styles.methodSub}>{method.sub}</Text>
                  </View>
                  <View
                    style={[
                      styles.radioOuter,
                      active && styles.radioOuterActive,
                    ]}
                  >
                    {active && <View style={styles.radioInner} />}
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Order Mini Preview */}
        <View style={[styles.sectionCard, SHADOWS.card]}>
          <View style={styles.sectionTitleRow}>
            <Ionicons name="cube-outline" size={18} color={COLORS.copper} />
            <Text style={styles.sectionTitle}>
              Sản phẩm trong đơn ({totals.totalQuantity})
            </Text>
          </View>
          {items.map((item) => (
            <View key={item.key} style={styles.miniItemRow}>
              <Text style={styles.miniItemName} numberOfLines={1}>
                {item.quantity}x {item.name} ({item.variantName})
              </Text>
              <Text style={styles.miniItemPrice}>
                {formatCurrency(item.price * item.quantity)}
              </Text>
            </View>
          ))}
        </View>

        <CartSummary totals={totals} showCheckoutButton={false} />

        <Pressable
          onPress={handleConfirmOrder}
          disabled={items.length === 0}
          style={({ pressed }) => [
            styles.confirmBtn,
            SHADOWS.elevated,
            items.length === 0 && { opacity: 0.45 },
            pressed && { transform: [{ scale: 0.985 }] },
          ]}
        >
          <Ionicons name="shield-checkmark" size={20} color={COLORS.white} />
          <Text style={styles.confirmBtnText}>
            Đặt hàng ngay · {formatCurrency(totals.grandTotal)}
          </Text>
        </Pressable>
      </ScrollView>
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
  scrollContent: {
    paddingHorizontal: 14,
    paddingBottom: 30,
    gap: 14,
  },
  sectionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.ink,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.inkSecondary,
    marginBottom: 5,
    marginTop: 8,
  },
  input: {
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.ink,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 10,
  },
  methodsList: {
    gap: 10,
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.canvas,
  },
  methodRowActive: {
    borderColor: COLORS.obsidian,
    backgroundColor: COLORS.surfaceSoft,
  },
  methodIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodIconBoxActive: {
    backgroundColor: COLORS.obsidian,
  },
  methodInfo: {
    flex: 1,
  },
  methodLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.ink,
  },
  methodSub: {
    fontSize: 11,
    color: COLORS.inkSecondary,
    marginTop: 2,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: COLORS.copper,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.copper,
  },
  miniItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    gap: 10,
  },
  miniItemName: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  miniItemPrice: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.ink,
  },
  confirmBtn: {
    height: 54,
    borderRadius: 16,
    backgroundColor: COLORS.copper,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  confirmBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
  },
  successContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 18,
  },
  successCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 24,
    alignItems: 'center',
  },
  successBadgeCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: COLORS.emerald,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  successEyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: COLORS.emerald,
    marginBottom: 6,
  },
  successTitle: {
    fontSize: 23,
    fontWeight: '800',
    color: COLORS.ink,
    textAlign: 'center',
  },
  successSubtitle: {
    fontSize: 13,
    color: COLORS.inkSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 20,
  },
  orderCodeBold: {
    color: COLORS.obsidian,
    fontWeight: '800',
  },
  receiptBox: {
    width: '100%',
    backgroundColor: COLORS.canvas,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    gap: 10,
    marginBottom: 20,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  receiptLabel: {
    fontSize: 12,
    color: COLORS.inkSecondary,
    fontWeight: '600',
  },
  receiptValue: {
    fontSize: 12,
    color: COLORS.ink,
    fontWeight: '700',
  },
  receiptDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 4,
  },
  receiptTotalLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.ink,
  },
  receiptTotalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.copper,
  },
  continueBtn: {
    width: '100%',
    height: 50,
    borderRadius: 15,
    backgroundColor: COLORS.obsidian,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  continueBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '800',
  },
});
