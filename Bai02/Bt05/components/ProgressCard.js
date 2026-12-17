import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SHADOWS } from '../styles/theme';

const STATUS_META = {
  idle: {
    label: 'Chưa bắt đầu',
    bg: 'rgba(15, 23, 42, 0.72)',
    text: '#E2E8F0',
    dot: '#94A3B8',
  },
  running: {
    label: 'Đang thực hiện',
    bg: 'rgba(234, 88, 12, 0.92)',
    text: '#FFFFFF',
    dot: '#FDE68A',
  },
  completed: {
    label: 'Hoàn thành 100%',
    bg: 'rgba(5, 150, 105, 0.94)',
    text: '#FFFFFF',
    dot: '#A7F3D0',
  },
};

const ProgressCard = ({ goal, completedSteps, status, onSelectStep }) => {
  const totalSteps = goal.totalSteps || 4;
  const percent = Math.round((completedSteps / totalSteps) * 100);
  const isCompleted = status === 'completed' || percent >= 100;

  // Giá trị Animated cho thanh tiến độ, nhịp phóng to thẻ, badge % và ảnh bìa
  const progressAnim = useRef(new Animated.Value(percent)).current;
  const cardScaleAnim = useRef(new Animated.Value(1)).current;
  const badgeScaleAnim = useRef(new Animated.Value(1)).current;
  const photoScaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: percent,
      duration: 520,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();

    if (completedSteps > 0 || status === 'running') {
      Animated.sequence([
        Animated.spring(cardScaleAnim, {
          toValue: 1.024,
          friction: 5,
          tension: 120,
          useNativeDriver: true,
        }),
        Animated.spring(cardScaleAnim, {
          toValue: 1,
          friction: 6,
          tension: 90,
          useNativeDriver: true,
        }),
      ]).start();

      Animated.sequence([
        Animated.timing(badgeScaleAnim, {
          toValue: 1.16,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.spring(badgeScaleAnim, {
          toValue: 1,
          friction: 4,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [percent, completedSteps, status, progressAnim, cardScaleAnim, badgeScaleAnim]);

  useEffect(() => {
    Animated.timing(photoScaleAnim, {
      toValue: status === 'idle' ? 1 : 1.06,
      duration: 600,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  }, [status, photoScaleAnim]);

  const statusInfo = STATUS_META[status] || STATUS_META.idle;
  const barColor = isCompleted ? COLORS.emerald : goal.accentColor;

  return (
    <Animated.View
      style={[
        styles.card,
        SHADOWS.card,
        isCompleted && styles.cardCompleted,
        { transform: [{ scale: cardScaleAnim }] },
      ]}
    >
      {/* Ảnh bìa mục tiêu chân thực có hiệu ứng zoom nhẹ khi bắt đầu */}
      <View style={styles.heroWrap}>
        <Animated.Image
          source={goal.image}
          style={[styles.heroImg, { transform: [{ scale: photoScaleAnim }] }]}
          resizeMode="cover"
        />
        <View style={styles.heroOverlay} />

        <View style={styles.heroTopRow}>
          <View style={[styles.categoryPill, { backgroundColor: goal.softBg }]}>
            <Text style={[styles.categoryText, { color: goal.accentColor }]}>
              {goal.icon} {goal.category}
            </Text>
          </View>

          <View style={[styles.statusPill, { backgroundColor: statusInfo.bg }]}>
            <View
              style={[styles.statusDot, { backgroundColor: statusInfo.dot }]}
            />
            <Text style={[styles.statusText, { color: statusInfo.text }]}>
              {statusInfo.label}
            </Text>
          </View>
        </View>

        <View style={styles.heroBottomRow}>
          <Text style={styles.heroDuration}>⏱ {goal.duration}</Text>
          <Text style={styles.heroStreak}>🔥 Chuỗi {goal.streak} ngày</Text>
        </View>
      </View>

      {/* Nội dung thẻ tiến độ */}
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <View style={styles.titleCol}>
            <Text style={styles.title}>{goal.title}</Text>
            <Text style={styles.subtitle}>{goal.subtitle}</Text>
          </View>

          <Animated.View
            style={[
              styles.percentBadge,
              {
                backgroundColor: isCompleted ? COLORS.emeraldSoft : goal.softBg,
                transform: [{ scale: badgeScaleAnim }],
              },
            ]}
          >
            <Text
              style={[
                styles.percentText,
                { color: isCompleted ? COLORS.emeraldDark : goal.accentColor },
              ]}
            >
              {percent}%
            </Text>
          </Animated.View>
        </View>

        {/* Thanh tiến độ Animated */}
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>
            Tiến độ: {completedSteps}/{totalSteps} chặng
          </Text>
          <Text style={styles.xpLabel}>+{goal.xpReward} XP khi hoàn tất</Text>
        </View>

        <View style={styles.track}>
          <Animated.View
            style={[
              styles.fill,
              {
                backgroundColor: barColor,
                width: progressAnim.interpolate({
                  inputRange: [0, 100],
                  outputRange: ['0%', '100%'],
                }),
              },
            ]}
          />
        </View>

        {/* Danh sách các chặng mục tiêu */}
        <View style={styles.milestoneList}>
          {goal.milestones.map((stepText, idx) => {
            const done = idx < completedSteps;
            const current = idx === completedSteps && status === 'running';
            return (
              <TouchableOpacity
                key={idx}
                activeOpacity={0.75}
                onPress={() => onSelectStep && onSelectStep(idx + 1)}
                style={[
                  styles.milestoneRow,
                  done && styles.milestoneRowDone,
                  current && {
                    backgroundColor: goal.softBg,
                    borderColor: goal.accentColor,
                  },
                ]}
              >
                <View
                  style={[
                    styles.stepCircle,
                    done && {
                      backgroundColor: COLORS.emerald,
                      borderColor: COLORS.emerald,
                    },
                    current && { borderColor: goal.accentColor },
                  ]}
                >
                  <Text
                    style={[
                      styles.stepCircleText,
                      done && { color: '#FFFFFF' },
                      current && { color: goal.accentColor },
                    ]}
                  >
                    {done ? '✓' : idx + 1}
                  </Text>
                </View>

                <Text
                  style={[
                    styles.milestoneText,
                    done && styles.milestoneTextDone,
                    current && styles.milestoneTextCurrent,
                  ]}
                  numberOfLines={1}
                >
                  {stepText}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </Animated.View>
  );
};

export default ProgressCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  cardCompleted: {
    borderColor: '#6EE7B7',
    borderWidth: 1.5,
  },
  heroWrap: {
    height: 146,
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: COLORS.navy,
  },
  heroImg: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.34)',
  },
  heroTopRow: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '800',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    gap: 6,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  heroBottomRow: {
    position: 'absolute',
    bottom: 10,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroDuration: {
    color: '#F8FAFC',
    fontSize: 12,
    fontWeight: '700',
    backgroundColor: 'rgba(15, 23, 42, 0.62)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 10,
  },
  heroStreak: {
    color: '#FEF3C7',
    fontSize: 12,
    fontWeight: '700',
    backgroundColor: 'rgba(15, 23, 42, 0.62)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 10,
  },
  body: {
    padding: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  titleCol: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.ink,
    lineHeight: 23,
  },
  subtitle: {
    fontSize: 12.5,
    color: COLORS.inkSecondary,
    marginTop: 3,
    lineHeight: 18,
  },
  percentBadge: {
    minWidth: 56,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  percentText: {
    fontSize: 15,
    fontWeight: '900',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 7,
  },
  progressLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.ink,
  },
  xpLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.gold,
  },
  track: {
    height: 11,
    borderRadius: 999,
    backgroundColor: COLORS.surfaceMuted,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 999,
  },
  milestoneList: {
    marginTop: 14,
    gap: 8,
  },
  milestoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 11,
    paddingVertical: 9,
    borderRadius: 13,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  milestoneRowDone: {
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  stepCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.inkMuted,
  },
  milestoneText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  milestoneTextDone: {
    color: COLORS.emeraldDark,
    textDecorationLine: 'line-through',
  },
  milestoneTextCurrent: {
    color: COLORS.ink,
    fontWeight: '700',
  },
});
