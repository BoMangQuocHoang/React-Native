import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { selectCartTotalQuantity } from '../store/cartSlice';
import { COLORS, SHADOWS } from '../styles/theme';

export default function CartBadge({ onPress, dark = false }) {
  const totalQuantity = useSelector(selectCartTotalQuantity);
  const bounceAnim = useRef(new Animated.Value(1)).current;
  const prevQtyRef = useRef(totalQuantity);

  useEffect(() => {
    if (totalQuantity !== prevQtyRef.current) {
      prevQtyRef.current = totalQuantity;
      bounceAnim.setValue(0.65);
      Animated.spring(bounceAnim, {
        toValue: 1,
        friction: 4,
        tension: 140,
        useNativeDriver: true,
      }).start();
    }
  }, [totalQuantity, bounceAnim]);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        dark ? styles.buttonDark : styles.buttonLight,
        SHADOWS.card,
        pressed && styles.pressed,
      ]}
      accessibilityLabel={`Giỏ hàng có ${totalQuantity} sản phẩm`}
    >
      <Ionicons
        name="bag-outline"
        size={21}
        color={dark ? COLORS.white : COLORS.obsidian}
      />

      {totalQuantity > 0 && (
        <Animated.View
          style={[
            styles.badge,
            { transform: [{ scale: bounceAnim }] },
          ]}
        >
          <Text style={styles.badgeText}>
            {totalQuantity > 99 ? '99+' : totalQuantity}
          </Text>
        </Animated.View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  buttonLight: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  buttonDark: {
    backgroundColor: 'rgba(18, 21, 28, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
  },
  pressed: {
    transform: [{ scale: 0.94 }],
    opacity: 0.9,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 5,
    backgroundColor: COLORS.copper,
    borderWidth: 2,
    borderColor: COLORS.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
});
