import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SHADOWS } from '../styles/theme';

const WEEKEND_PHOTO = require('../assets/weekend_empty.jpg');

const EmptySchedule = ({ day, onJumpToMonday }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(18)).current;

  useEffect(() => {
    fadeAnim.setValue(0);
    slideAnim.setValue(18);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 320,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, [day.key, fadeAnim, slideAnim]);

  return (
    <Animated.View
      style={[
        styles.card,
        SHADOWS.card,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <View style={styles.photoWrap}>
        <Image source={WEEKEND_PHOTO} style={styles.photo} resizeMode="cover" />
        <View style={styles.photoOverlay} />
        <View style={styles.dayTag}>
          <Text style={styles.dayTagText}>
            🌿 {day.fullName} · {day.dateFull}
          </Text>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.iconBadge}>
          <Text style={styles.iconText}>☕</Text>
        </View>

        <Text style={styles.title}>
          Không có lịch học vào {day.fullName}
        </Text>
        <Text style={styles.subtitle}>
          Hôm nay bạn không có tiết học trên giảng đường. Hãy dành thời gian
          nghỉ ngơi, ôn tập kiến thức hoặc chuẩn bị bài cho tuần mới nhé!
        </Text>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onJumpToMonday}
          style={styles.ctaBtn}
        >
          <Text style={styles.ctaText}>📅 Quay lại lịch Thứ 2 (5 môn học)</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

export default EmptySchedule;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  photoWrap: {
    height: 164,
    position: 'relative',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.24)',
  },
  dayTag: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(15, 23, 42, 0.72)',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
  },
  dayTagText: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: '800',
  },
  body: {
    padding: 18,
    alignItems: 'center',
  },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -40,
    borderWidth: 3,
    borderColor: COLORS.surface,
  },
  iconText: {
    fontSize: 22,
  },
  title: {
    fontSize: 17.5,
    fontWeight: '900',
    color: COLORS.ink,
    marginTop: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.inkSecondary,
    textAlign: 'center',
    lineHeight: 19.5,
    marginTop: 6,
  },
  ctaBtn: {
    marginTop: 16,
    backgroundColor: COLORS.navy,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 14,
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
});
