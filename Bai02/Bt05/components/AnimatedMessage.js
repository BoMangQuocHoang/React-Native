import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SHADOWS } from '../styles/theme';

const MESSAGE_THEMES = {
  started: {
    bg: '#EEF2FF',
    border: '#A5B4FC',
    iconBg: '#4F46E5',
    icon: '🚀',
    titleColor: '#312E81',
    subColor: '#4338CA',
    tag: 'BẮT ĐẦU PHIÊN',
  },
  progress: {
    bg: '#FFF7ED',
    border: '#FDBA74',
    iconBg: '#EA580C',
    icon: '⚡',
    titleColor: '#7C2D12',
    subColor: '#C2410C',
    tag: 'CẬP NHẬT TIẾN ĐỘ',
  },
  completed: {
    bg: '#ECFDF5',
    border: '#6EE7B7',
    iconBg: '#059669',
    icon: '🏆',
    titleColor: '#064E3B',
    subColor: '#047857',
    tag: 'HOÀN THÀNH 100%',
  },
};

const AnimatedMessage = ({
  visible,
  type = 'started',
  title,
  subtitle,
  xpEarned = 0,
  streak = 0,
  triggerKey = 0,
  onClose,
}) => {
  const [shouldRender, setShouldRender] = useState(visible);

  // 4 giá trị Animated: Hiện dần (opacity), Di chuyển (translateY), Phóng to (scale), Xoay icon (rotate)
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(28)).current;
  const scaleAnim = useRef(new Animated.Value(0.74)).current;
  const iconRotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setShouldRender(true);
      opacityAnim.setValue(0);
      translateYAnim.setValue(28);
      scaleAnim.setValue(0.74);
      iconRotateAnim.setValue(0);

      Animated.parallel([
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 280,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.spring(translateYAnim, {
          toValue: 0,
          friction: 7,
          tension: 65,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.spring(scaleAnim, {
            toValue: 1.045,
            friction: 5,
            tension: 110,
            useNativeDriver: true,
          }),
          Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 6,
            tension: 90,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(iconRotateAnim, {
            toValue: 1,
            duration: 240,
            easing: Easing.out(Easing.back(2)),
            useNativeDriver: true,
          }),
          Animated.spring(iconRotateAnim, {
            toValue: 0,
            friction: 4,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    } else if (shouldRender) {
      Animated.parallel([
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(translateYAnim, {
          toValue: 18,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0.9,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setShouldRender(false);
      });
    }
  }, [
    visible,
    triggerKey,
    shouldRender,
    opacityAnim,
    translateYAnim,
    scaleAnim,
    iconRotateAnim,
  ]);

  if (!shouldRender) {
    return null;
  }

  const palette = MESSAGE_THEMES[type] || MESSAGE_THEMES.started;

  const spin = iconRotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '-14deg'],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        SHADOWS.card,
        {
          backgroundColor: palette.bg,
          borderColor: palette.border,
          opacity: opacityAnim,
          transform: [{ translateY: translateYAnim }, { scale: scaleAnim }],
        },
      ]}
    >
      <View style={styles.topRow}>
        <Animated.View
          style={[
            styles.iconCircle,
            { backgroundColor: palette.iconBg, transform: [{ rotate: spin }] },
          ]}
        >
          <Text style={styles.iconText}>{palette.icon}</Text>
        </Animated.View>

        <View style={styles.contentCol}>
          <View style={styles.tagRow}>
            <View
              style={[
                styles.tagPill,
                { backgroundColor: 'rgba(255, 255, 255, 0.78)' },
              ]}
            >
              <Text style={[styles.tagText, { color: palette.iconBg }]}>
                {palette.tag}
              </Text>
            </View>
          </View>

          <Text style={[styles.title, { color: palette.titleColor }]}>
            {title}
          </Text>
          <Text style={[styles.subtitle, { color: palette.subColor }]}>
            {subtitle}
          </Text>
        </View>

        {onClose ? (
          <TouchableOpacity
            onPress={onClose}
            style={styles.closeBtn}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {type === 'completed' && (
        <View style={styles.rewardRow}>
          <View style={styles.rewardChip}>
            <Text style={styles.rewardText}>✨ +{xpEarned} XP tích lũy</Text>
          </View>
          <View style={styles.rewardChip}>
            <Text style={styles.rewardText}>🔥 Chuỗi {streak} ngày liên tiếp</Text>
          </View>
        </View>
      )}
    </Animated.View>
  );
};

export default AnimatedMessage;

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    borderWidth: 1.5,
    padding: 14,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 21,
  },
  contentCol: {
    flex: 1,
  },
  tagRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  tagPill: {
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  title: {
    fontSize: 14.5,
    fontWeight: '800',
    lineHeight: 20,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 2,
    lineHeight: 17,
  },
  closeBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(15, 23, 42, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.inkSecondary,
  },
  rewardRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 11,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(5, 150, 105, 0.18)',
  },
  rewardChip: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  rewardText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.emeraldDark,
  },
});
