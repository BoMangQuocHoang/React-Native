import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { GOALS, STUDENT_PROFILE } from './data/goals';
import { COLORS, SHADOWS } from './styles/theme';
import ProgressCard from './components/ProgressCard';
import ActionButton from './components/ActionButton';
import AnimatedMessage from './components/AnimatedMessage';

export default function App() {
  const [selectedGoalId, setSelectedGoalId] = useState(GOALS[0].id);
  const [progressByGoal, setProgressByGoal] = useState({
    g1: 0,
    g2: 1,
    g3: 0,
  });
  const [statusByGoal, setStatusByGoal] = useState({
    g1: 'idle',
    g2: 'running',
    g3: 'idle',
  });
  const [toast, setToast] = useState({
    visible: false,
    type: 'started',
    title: '',
    subtitle: '',
    triggerKey: 0,
  });

  const activeGoal =
    GOALS.find((item) => item.id === selectedGoalId) || GOALS[0];
  const completedSteps = progressByGoal[activeGoal.id] || 0;
  const activeStatus = statusByGoal[activeGoal.id] || 'idle';

  const completedGoalsCount = GOALS.filter(
    (g) => statusByGoal[g.id] === 'completed'
  ).length;
  const totalXp = GOALS.reduce(
    (sum, g) =>
      sum + (statusByGoal[g.id] === 'completed' ? g.xpReward : 0),
    320
  );

  const showAnimatedNotice = (type, title, subtitle) => {
    setToast((prev) => ({
      visible: true,
      type,
      title,
      subtitle,
      triggerKey: prev.triggerKey + 1,
    }));
  };

  const handleSelectGoal = (goalId) => {
    setSelectedGoalId(goalId);
    setToast((prev) => ({ ...prev, visible: false }));
  };

  const handlePrimaryAction = () => {
    const total = activeGoal.totalSteps;

    if (activeStatus === 'idle') {
      setStatusByGoal((prev) => ({ ...prev, [activeGoal.id]: 'running' }));
      setProgressByGoal((prev) => ({ ...prev, [activeGoal.id]: 1 }));
      showAnimatedNotice(
        'started',
        `Đã bắt đầu: ${activeGoal.title}`,
        'Chặng 1/4 đang chạy · Thanh tiến độ & thông báo vừa kích hoạt hiệu ứng!'
      );
      return;
    }

    if (activeStatus === 'running') {
      const nextStep = Math.min(completedSteps + 1, total);
      const isNowDone = nextStep >= total;

      setProgressByGoal((prev) => ({ ...prev, [activeGoal.id]: nextStep }));
      setStatusByGoal((prev) => ({
        ...prev,
        [activeGoal.id]: isNowDone ? 'completed' : 'running',
      }));

      if (isNowDone) {
        showAnimatedNotice(
          'completed',
          `Hoàn thành xuất sắc: ${activeGoal.title}!`,
          `Bạn đã chinh phục trọn vẹn ${total}/${total} chặng mục tiêu hôm nay.`
        );
      } else {
        const pct = Math.round((nextStep / total) * 100);
        showAnimatedNotice(
          'progress',
          `Tiến độ đạt ${pct}% (${nextStep}/${total} chặng)`,
          `Tuyệt vời! Tiếp tục duy trì nhịp độ để nhận +${activeGoal.xpReward} XP.`
        );
      }
      return;
    }

    // Nếu đã hoàn thành, nhấn nút chính sẽ đặt lại để thực hiện vòng mới
    setProgressByGoal((prev) => ({ ...prev, [activeGoal.id]: 0 }));
    setStatusByGoal((prev) => ({ ...prev, [activeGoal.id]: 'idle' }));
    setToast((prev) => ({ ...prev, visible: false }));
  };

  const handleCompleteNow = () => {
    const total = activeGoal.totalSteps;
    setProgressByGoal((prev) => ({ ...prev, [activeGoal.id]: total }));
    setStatusByGoal((prev) => ({ ...prev, [activeGoal.id]: 'completed' }));
    showAnimatedNotice(
      'completed',
      `Chúc mừng! Hoàn thành 100% mục tiêu`,
      `Đã hoàn tất toàn bộ "${activeGoal.title}" và mở khóa huy hiệu thành tích.`
    );
  };

  const handleReset = () => {
    setProgressByGoal((prev) => ({ ...prev, [activeGoal.id]: 0 }));
    setStatusByGoal((prev) => ({ ...prev, [activeGoal.id]: 'idle' }));
    setToast((prev) => ({ ...prev, visible: false }));
  };

  const handleJumpToStep = (stepNumber) => {
    const total = activeGoal.totalSteps;
    const isDone = stepNumber >= total;
    setProgressByGoal((prev) => ({ ...prev, [activeGoal.id]: stepNumber }));
    setStatusByGoal((prev) => ({
      ...prev,
      [activeGoal.id]: isDone ? 'completed' : 'running',
    }));
    showAnimatedNotice(
      isDone ? 'completed' : 'progress',
      isDone
        ? `Hoàn thành 100% mục tiêu!`
        : `Đã cập nhật đến chặng ${stepNumber}/${total}`,
      isDone
        ? `Tuyệt vời! Bạn đã hoàn tất "${activeGoal.title}".`
        : activeGoal.milestones[stepNumber - 1]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.canvas} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header thông tin ứng dụng & sinh viên */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.brandTag}>PULSEGOAL · ANIMATEAPP</Text>
            <Text style={styles.headerTitle}>Mục tiêu hôm nay</Text>
            <Text style={styles.headerSub}>
              {STUDENT_PROFILE.fullName} · {STUDENT_PROFILE.className}
            </Text>
          </View>

          <View style={[styles.avatarBox, SHADOWS.card]}>
            <Text style={styles.avatarText}>{STUDENT_PROFILE.initials}</Text>
          </View>
        </View>

        {/* Thanh chỉ số tổng quan nhanh */}
        <View style={[styles.statsStrip, SHADOWS.card]}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>
              {completedGoalsCount}/{GOALS.length}
            </Text>
            <Text style={styles.statLabel}>Mục tiêu xong</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: COLORS.amber }]}>
              🔥 {activeGoal.streak} ngày
            </Text>
            <Text style={styles.statLabel}>Chuỗi hiện tại</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: COLORS.indigo }]}>
              {totalXp} XP
            </Text>
            <Text style={styles.statLabel}>Điểm tích lũy</Text>
          </View>
        </View>

        {/* Bộ chọn nhanh 3 mục tiêu học tập & rèn luyện */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.goalTabs}
        >
          {GOALS.map((item) => {
            const selected = item.id === activeGoal.id;
            const done = statusByGoal[item.id] === 'completed';
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => handleSelectGoal(item.id)}
                activeOpacity={0.85}
                style={[
                  styles.goalChip,
                  selected && {
                    backgroundColor: COLORS.navy,
                    borderColor: COLORS.navy,
                  },
                ]}
              >
                <Image source={item.image} style={styles.goalChipThumb} />
                <View style={styles.goalChipTextCol}>
                  <Text
                    style={[
                      styles.goalChipCat,
                      selected && { color: '#94A3B8' },
                    ]}
                  >
                    {item.icon} {item.category}
                  </Text>
                  <Text
                    style={[
                      styles.goalChipTitle,
                      selected && { color: '#FFFFFF' },
                    ]}
                    numberOfLines={1}
                  >
                    {item.title}
                  </Text>
                </View>
                {done && (
                  <View style={styles.doneMiniBadge}>
                    <Text style={styles.doneMiniText}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Component 1: Thẻ tiến độ có hiệu ứng động */}
        <ProgressCard
          goal={activeGoal}
          completedSteps={completedSteps}
          status={activeStatus}
          onSelectStep={handleJumpToStep}
        />

        {/* Component 2: Nút bắt đầu & điều khiển phiên tập có hiệu ứng động */}
        <ActionButton
          status={activeStatus}
          completedSteps={completedSteps}
          totalSteps={activeGoal.totalSteps}
          accentColor={activeGoal.accentColor}
          onPrimaryPress={handlePrimaryAction}
          onCompleteNow={handleCompleteNow}
          onReset={handleReset}
        />

        {/* Component 3: Thông báo hoàn thành xuất hiện, phóng to & di chuyển */}
        <AnimatedMessage
          visible={toast.visible}
          type={toast.type}
          title={toast.title}
          subtitle={toast.subtitle}
          xpEarned={activeGoal.xpReward}
          streak={activeGoal.streak + 1}
          triggerKey={toast.triggerKey}
          onClose={() => setToast((prev) => ({ ...prev, visible: false }))}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 32,
    gap: 14,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandTag: {
    fontSize: 10.5,
    fontWeight: '800',
    color: COLORS.indigo,
    letterSpacing: 1,
  },
  headerTitle: {
    fontSize: 23,
    fontWeight: '900',
    color: COLORS.ink,
    marginTop: 2,
  },
  headerSub: {
    fontSize: 12.5,
    color: COLORS.inkSecondary,
    fontWeight: '600',
    marginTop: 2,
  },
  avatarBox: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.indigoSoft,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },
  statsStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.ink,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.inkMuted,
    fontWeight: '600',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: COLORS.border,
  },
  goalTabs: {
    gap: 10,
    paddingVertical: 2,
  },
  goalChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 8,
    gap: 9,
    width: 222,
  },
  goalChipThumb: {
    width: 40,
    height: 40,
    borderRadius: 11,
  },
  goalChipTextCol: {
    flex: 1,
  },
  goalChipCat: {
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.inkMuted,
  },
  goalChipTitle: {
    fontSize: 12.5,
    fontWeight: '800',
    color: COLORS.ink,
    marginTop: 1,
  },
  doneMiniBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.emerald,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneMiniText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
  },
});
