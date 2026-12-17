import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SHADOWS } from '../styles/theme';

const ActionButton = ({
  status,
  completedSteps,
  totalSteps,
  accentColor = COLORS.indigo,
  onPrimaryPress,
  onCompleteNow,
  onReset,
}) => {
  const pressScale = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const iconShift = useRef(new Animated.Value(0)).current;

  // Vòng sáng lan tỏa nhẹ khi nút sẵn sàng bấm
  useEffect(() => {
    if (status === 'completed') {
      pulseAnim.setValue(0);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1400,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );

    loop.start();
    return () => loop.stop();
  }, [status, pulseAnim]);

  const handlePressIn = () => {
    Animated.parallel([
      Animated.spring(pressScale, {
        toValue: 0.95,
        friction: 5,
        tension: 140,
        useNativeDriver: true,
      }),
      Animated.timing(iconShift, {
        toValue: 5,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(pressScale, {
        toValue: 1,
        friction: 4,
        tension: 120,
        useNativeDriver: true,
      }),
      Animated.spring(iconShift, {
        toValue: 0,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const getButtonConfig = () => {
    if (status === 'completed') {
      return {
        bg: COLORS.emerald,
        icon: '↺',
        title: 'Thực hiện lại mục tiêu',
        subtitle: 'Đã hoàn thành 100% · Nhấn để bắt đầu vòng mới',
      };
    }
    if (status === 'running') {
      const nextStep = Math.min(completedSteps + 1, totalSteps);
      return {
        bg: accentColor,
        icon: '⚡',
        title: `Hoàn thành chặng ${nextStep}/${totalSteps}`,
        subtitle: 'Nhấn để tăng +25% tiến độ & kích hoạt hiệu ứng',
      };
    }
    return {
      bg: COLORS.navy,
      icon: '▶',
      title: 'Bắt đầu mục tiêu',
      subtitle: 'Khởi động phiên thực hiện & mở hiệu ứng động',
    };
  };

  const cfg = getButtonConfig();

  const ringScale = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.045],
  });
  const ringOpacity = pulseAnim.interpolate({
    inputRange: [0, 0.7, 1],
    outputRange: [0.35, 0.12, 0],
  });

  return (
    <View style={styles.wrapper}>
      <View style={styles.pulseContainer}>
        {status !== 'completed' && (
          <Animated.View
            pointerEvents="none"
            style={[
              styles.pulseRing,
              {
                borderColor: cfg.bg,
                opacity: ringOpacity,
                transform: [{ scale: ringScale }],
              },
            ]}
          />
        )}

        <Animated.View style={{ transform: [{ scale: pressScale }] }}>
          <Pressable
            onPress={onPrimaryPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={[
              styles.primaryBtn,
              SHADOWS.button,
              { backgroundColor: cfg.bg },
            ]}
          >
            <View style={styles.iconBox}>
              <Text style={styles.iconText}>{cfg.icon}</Text>
            </View>

            <View style={styles.labelCol}>
              <Text style={styles.btnTitle}>{cfg.title}</Text>
              <Text style={styles.btnSub}>{cfg.subtitle}</Text>
            </View>

            <Animated.View
              style={[
                styles.arrowWrap,
                { transform: [{ translateX: iconShift }] },
              ]}
            >
              <Text style={styles.arrowText}>→</Text>
            </Animated.View>
          </Pressable>
        </Animated.View>
      </View>

      {/* Hàng nút phụ hỗ trợ trải nghiệm nhanh hiệu ứng hoàn thành & đặt lại */}
      <View style={styles.secondaryRow}>
        <TouchableOpacity
          style={[
            styles.secondaryBtn,
            status === 'completed' && styles.secondaryBtnDisabled,
          ]}
          activeOpacity={0.8}
          disabled={status === 'completed'}
          onPress={onCompleteNow}
        >
          <Text
            style={[
              styles.secondaryText,
              status === 'completed' && { color: COLORS.inkMuted },
            ]}
          >
            ✨ Hoàn thành ngay (100%)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.secondaryBtn,
            status === 'idle' &&
              completedSteps === 0 &&
              styles.secondaryBtnDisabled,
          ]}
          activeOpacity={0.8}
          disabled={status === 'idle' && completedSteps === 0}
          onPress={onReset}
        >
          <Text
            style={[
              styles.secondaryText,
              status === 'idle' &&
                completedSteps === 0 && { color: COLORS.inkMuted },
            ]}
          >
            ↺ Đặt lại (0%)
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ActionButton;

const styles = StyleSheet.create({
  wrapper: {
    gap: 10,
  },
  pulseContainer: {
    position: 'relative',
    justifyContent: 'center',
  },
  pulseRing: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 20,
    borderWidth: 2,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 15,
    gap: 12,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '800',
  },
  labelCol: {
    flex: 1,
  },
  btnTitle: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '800',
  },
  btnSub: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 11.5,
    marginTop: 2,
  },
  arrowWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  secondaryRow: {
    flexDirection: 'row',
    gap: 10,
  },
  secondaryBtn: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnDisabled: {
    opacity: 0.55,
  },
  secondaryText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.ink,
  },
});
