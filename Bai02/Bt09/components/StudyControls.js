import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../styles/theme';

function ActionButton({
  label,
  icon,
  iconPosition = 'left',
  disabled = false,
  containerStyle,
  textStyle,
  iconColor,
  onPress,
}) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    if (disabled) return;
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      friction: 7,
      tension: 140,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 7,
      tension: 140,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={[styles.flexBtn, { transform: [{ scale: scaleAnim }] }]}>
      <Pressable
        disabled={disabled}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.baseBtn,
          containerStyle,
          disabled && styles.disabledBtn,
        ]}
      >
        {icon && iconPosition === 'left' ? (
          <Ionicons name={icon} size={17} color={iconColor} />
        ) : null}
        <Text style={[styles.baseBtnText, textStyle]} numberOfLines={1}>
          {label}
        </Text>
        {icon && iconPosition === 'right' ? (
          <Ionicons name={icon} size={17} color={iconColor} />
        ) : null}
      </Pressable>
    </Animated.View>
  );
}

export default function StudyControls({
  canGoBack = false,
  isLastCard = false,
  currentStatus = null,
  onPrev,
  onNext,
  onMarkMastered,
  onMarkReview,
}) {
  const isReviewActive = currentStatus === 'review';
  const isMasteredActive = currentStatus === 'mastered';

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <ActionButton
          label="Cần ôn tập"
          icon="refresh-circle"
          onPress={onMarkReview}
          iconColor={isReviewActive ? COLORS.white : COLORS.review}
          containerStyle={[
            styles.evalBtn,
            SHADOWS.card,
            isReviewActive ? styles.reviewActive : styles.reviewDefault,
          ]}
          textStyle={{
            color: isReviewActive ? COLORS.white : COLORS.review,
          }}
        />

        <ActionButton
          label="Đã nhớ"
          icon="checkmark-circle"
          onPress={onMarkMastered}
          iconColor={isMasteredActive ? COLORS.white : COLORS.mastered}
          containerStyle={[
            styles.evalBtn,
            SHADOWS.card,
            isMasteredActive ? styles.masteredActive : styles.masteredDefault,
          ]}
          textStyle={{
            color: isMasteredActive ? COLORS.white : COLORS.mastered,
          }}
        />
      </View>

      <View style={styles.row}>
        <ActionButton
          label="Quay lại"
          icon="arrow-back"
          disabled={!canGoBack}
          onPress={onPrev}
          iconColor={canGoBack ? COLORS.ink : COLORS.inkMuted}
          containerStyle={[styles.navBtn, styles.prevBtn, SHADOWS.card]}
          textStyle={{ color: canGoBack ? COLORS.ink : COLORS.inkMuted }}
        />

        <ActionButton
          label={isLastCard ? 'Hoàn thành' : 'Tiếp theo'}
          icon={isLastCard ? 'trophy' : 'arrow-forward'}
          iconPosition="right"
          onPress={onNext}
          iconColor={COLORS.white}
          containerStyle={[
            styles.navBtn,
            isLastCard ? styles.finishBtn : styles.nextBtn,
            SHADOWS.elevated,
          ]}
          textStyle={{ color: COLORS.white }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  flexBtn: {
    flex: 1,
  },
  baseBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: 15,
    borderWidth: 1.5,
  },
  baseBtnText: {
    fontSize: 14,
    fontWeight: '800',
  },
  disabledBtn: {
    opacity: 0.45,
  },
  evalBtn: {
    minHeight: 48,
  },
  reviewDefault: {
    backgroundColor: COLORS.reviewSoft,
    borderColor: COLORS.reviewBorder,
  },
  reviewActive: {
    backgroundColor: COLORS.review,
    borderColor: COLORS.review,
  },
  masteredDefault: {
    backgroundColor: COLORS.masteredSoft,
    borderColor: COLORS.masteredBorder,
  },
  masteredActive: {
    backgroundColor: COLORS.mastered,
    borderColor: COLORS.mastered,
  },
  navBtn: {
    minHeight: 50,
  },
  prevBtn: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
  },
  nextBtn: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  finishBtn: {
    backgroundColor: COLORS.mastered,
    borderColor: COLORS.mastered,
  },
});
