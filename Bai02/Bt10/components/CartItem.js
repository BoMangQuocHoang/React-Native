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
import { COLORS, SHADOWS, formatCurrency } from '../styles/theme';

export default function CartItem({
  item,
  onIncrement,
  onDecrement,
  onRemove,
  onPressProduct,
}) {
  const rowScale = useRef(new Animated.Value(1)).current;

  const pulseRow = () => {
    Animated.sequence([
      Animated.spring(rowScale, {
        toValue: 0.985,
        friction: 7,
        tension: 150,
        useNativeDriver: true,
      }),
      Animated.spring(rowScale, {
        toValue: 1,
        friction: 6,
        tension: 130,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const lineTotal = item.price * item.quantity;

  return (
    <Animated.View
      style={[
        styles.card,
        SHADOWS.card,
        { transform: [{ scale: rowScale }] },
      ]}
    >
      <Pressable onPress={onPressProduct} style={styles.thumbWrap}>
        <Image source={item.image} style={styles.thumb} resizeMode="cover" />
      </Pressable>

      <View style={styles.infoCol}>
        <View style={styles.topRow}>
          <Text style={styles.brand} numberOfLines={1}>
            {item.brand}
          </Text>
          <Pressable
            onPress={() => onRemove(item.key)}
            style={({ pressed }) => [
              styles.removeBtn,
              pressed && styles.removeBtnPressed,
            ]}
            accessibilityLabel={`Xóa ${item.name}`}
          >
            <Ionicons name="trash-outline" size={16} color={COLORS.danger} />
          </Pressable>
        </View>

        <Pressable onPress={onPressProduct}>
          <Text style={styles.name} numberOfLines={1}>
            {item.name}
          </Text>
        </Pressable>

        <View style={styles.variantTag}>
          <View
            style={[
              styles.variantDot,
              { backgroundColor: item.variantColor || COLORS.obsidian },
            ]}
          />
          <Text style={styles.variantText}>{item.variantName}</Text>
        </View>

        <View style={styles.bottomRow}>
          <View>
            <Text style={styles.lineTotal}>{formatCurrency(lineTotal)}</Text>
            <Text style={styles.unitPrice}>
              {formatCurrency(item.price)} / sp
            </Text>
          </View>

          <View style={styles.stepper}>
            <Pressable
              onPress={() => {
                pulseRow();
                onDecrement(item.key);
              }}
              style={({ pressed }) => [
                styles.stepBtn,
                pressed && styles.stepBtnPressed,
              ]}
              accessibilityLabel="Giảm số lượng"
            >
              <Ionicons
                name={item.quantity === 1 ? 'trash-outline' : 'remove'}
                size={15}
                color={item.quantity === 1 ? COLORS.danger : COLORS.ink}
              />
            </Pressable>

            <Text style={styles.qtyValue}>{item.quantity}</Text>

            <Pressable
              onPress={() => {
                pulseRow();
                onIncrement(item.key);
              }}
              style={({ pressed }) => [
                styles.stepBtn,
                styles.stepBtnPlus,
                pressed && styles.stepBtnPressed,
              ]}
              accessibilityLabel="Tăng số lượng"
            >
              <Ionicons name="add" size={15} color={COLORS.white} />
            </Pressable>
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    gap: 12,
  },
  thumbWrap: {
    width: 92,
    height: 102,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: COLORS.surfaceSoft,
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  infoCol: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.7,
    color: COLORS.inkMuted,
  },
  removeBtn: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: COLORS.dangerSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeBtnPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.92 }],
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.ink,
    marginTop: 2,
  },
  variantTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: COLORS.surfaceSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    marginTop: 4,
  },
  variantDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'rgba(17, 19, 24, 0.16)',
  },
  variantText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  lineTotal: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.obsidian,
  },
  unitPrice: {
    fontSize: 11,
    color: COLORS.inkMuted,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceSoft,
    borderRadius: 12,
    padding: 3,
    gap: 4,
  },
  stepBtn: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBtnPlus: {
    backgroundColor: COLORS.obsidian,
  },
  stepBtnPressed: {
    transform: [{ scale: 0.9 }],
  },
  qtyValue: {
    minWidth: 22,
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.ink,
  },
});
