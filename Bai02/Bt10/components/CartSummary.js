import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  FREE_SHIPPING_THRESHOLD,
  SHADOWS,
  formatCurrency,
} from '../styles/theme';

export default function CartSummary({
  totals,
  onApplyPromo,
  onClearPromo,
  onCheckout,
  showCheckoutButton = true,
  checkoutLabel = 'Tiến hành thanh toán',
}) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  const {
    totalQuantity,
    subtotal,
    discount,
    shippingFee,
    grandTotal,
    qualifiesFreeShip,
    remainingForFreeShip,
    activePromo,
  } = totals;

  const progressRatio = Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD);

  const handleApply = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code !== 'AETHER10' && code !== 'FREESHIP') {
      setPromoError('Mã không hợp lệ (thử AETHER10 hoặc FREESHIP)');
      return;
    }
    setPromoError('');
    onApplyPromo && onApplyPromo(code);
    setPromoInput('');
  };

  return (
    <View style={[styles.card, SHADOWS.elevated]}>
      {/* Free Shipping Progress Banner */}
      <View style={styles.shippingBanner}>
        <View style={styles.shippingTop}>
          <Ionicons
            name={qualifiesFreeShip ? 'checkmark-circle' : 'car-outline'}
            size={16}
            color={qualifiesFreeShip ? COLORS.emerald : COLORS.copper}
          />
          <Text style={styles.shippingText}>
            {qualifiesFreeShip
              ? 'Đơn hàng đã đạt miễn phí vận chuyển hỏa tốc!'
              : `Mua thêm ${formatCurrency(remainingForFreeShip)} để được Freeship`}
          </Text>
        </View>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${Math.round(progressRatio * 100)}%`,
                backgroundColor: qualifiesFreeShip
                  ? COLORS.emerald
                  : COLORS.copper,
              },
            ]}
          />
        </View>
      </View>

      {/* Optional Promo Input */}
      {onApplyPromo && (
        <View style={styles.promoSection}>
          {activePromo ? (
            <View style={styles.activePromoPill}>
              <View style={styles.activePromoLeft}>
                <Ionicons name="pricetag" size={14} color={COLORS.emerald} />
                <Text style={styles.activePromoText}>
                  {activePromo.code} · {activePromo.label}
                </Text>
              </View>
              <Pressable onPress={onClearPromo}>
                <Ionicons name="close-circle" size={18} color={COLORS.inkMuted} />
              </Pressable>
            </View>
          ) : (
            <View>
              <View style={styles.promoRow}>
                <TextInput
                  value={promoInput}
                  onChangeText={(txt) => {
                    setPromoInput(txt);
                    if (promoError) setPromoError('');
                  }}
                  placeholder="Nhập mã ưu đãi (AETHER10 / FREESHIP)"
                  placeholderTextColor={COLORS.inkMuted}
                  autoCapitalize="characters"
                  style={styles.promoInput}
                />
                <Pressable onPress={handleApply} style={styles.promoApplyBtn}>
                  <Text style={styles.promoApplyText}>Áp dụng</Text>
                </Pressable>
              </View>
              {!!promoError && (
                <Text style={styles.promoErrorText}>{promoError}</Text>
              )}
            </View>
          )}
        </View>
      )}

      {/* Breakdown Rows */}
      <View style={styles.rowsContainer}>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Tổng số lượng sản phẩm</Text>
          <Text style={styles.rowValue}>{totalQuantity} sản phẩm</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.rowLabel}>Tạm tính</Text>
          <Text style={styles.rowValue}>{formatCurrency(subtotal)}</Text>
        </View>

        {discount > 0 && (
          <View style={styles.row}>
            <Text style={[styles.rowLabel, { color: COLORS.emerald }]}>
              Ưu đãi ({activePromo?.code})
            </Text>
            <Text style={[styles.rowValue, { color: COLORS.emerald }]}>
              -{formatCurrency(discount)}
            </Text>
          </View>
        )}

        <View style={styles.row}>
          <Text style={styles.rowLabel}>Phí vận chuyển</Text>
          <Text
            style={[
              styles.rowValue,
              shippingFee === 0 && { color: COLORS.emerald },
            ]}
          >
            {shippingFee === 0 ? 'Miễn phí' : formatCurrency(shippingFee)}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.totalRow}>
          <View>
            <Text style={styles.totalLabel}>Tổng thanh toán</Text>
            <Text style={styles.vatNote}>Đã bao gồm VAT · Cập nhật từ Redux</Text>
          </View>
          <Text style={styles.grandTotal}>{formatCurrency(grandTotal)}</Text>
        </View>
      </View>

      {showCheckoutButton && (
        <Pressable
          onPress={onCheckout}
          disabled={totalQuantity === 0}
          style={({ pressed }) => [
            styles.checkoutBtn,
            totalQuantity === 0 && styles.checkoutBtnDisabled,
            pressed && styles.checkoutBtnPressed,
          ]}
        >
          <Text style={styles.checkoutBtnText}>{checkoutLabel}</Text>
          <Ionicons name="arrow-forward" size={18} color={COLORS.white} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },
  shippingBanner: {
    backgroundColor: COLORS.surfaceSoft,
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
  },
  shippingTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  shippingText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.ink,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.surfaceMuted,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  promoSection: {
    marginBottom: 14,
  },
  promoRow: {
    flexDirection: 'row',
    gap: 8,
  },
  promoInput: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.ink,
  },
  promoApplyBtn: {
    height: 42,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: COLORS.obsidian,
    alignItems: 'center',
    justifyContent: 'center',
  },
  promoApplyText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  promoErrorText: {
    color: COLORS.danger,
    fontSize: 11,
    marginTop: 5,
    fontWeight: '600',
  },
  activePromoPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.emeraldSoft,
    borderWidth: 1,
    borderColor: COLORS.emeraldBorder,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  activePromoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  activePromoText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.emerald,
  },
  rowsContainer: {
    gap: 9,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowLabel: {
    fontSize: 13,
    color: COLORS.inkSecondary,
    fontWeight: '500',
  },
  rowValue: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.ink,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 4,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.ink,
  },
  vatNote: {
    fontSize: 11,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  grandTotal: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.copper,
  },
  checkoutBtn: {
    marginTop: 16,
    height: 50,
    borderRadius: 15,
    backgroundColor: COLORS.obsidian,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  checkoutBtnDisabled: {
    opacity: 0.45,
  },
  checkoutBtnPressed: {
    transform: [{ scale: 0.98 }],
    backgroundColor: COLORS.copper,
  },
  checkoutBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
  },
});
