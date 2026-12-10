import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getCourseProgress } from '../data/courses';
import { COLORS, SHADOWS } from '../styles/theme';

const STATUS_STYLES = {
  'Đang học': { bg: COLORS.emeraldSoft, text: COLORS.emeraldDark },
  'Hoàn thành': { bg: COLORS.tealSoft, text: COLORS.teal },
  'Sắp thi': { bg: COLORS.amberSoft, text: COLORS.amber },
};

const CourseCard = ({ course, onPress }) => {
  const { done, total, percent } = getCourseProgress(course);
  const statusStyle =
    STATUS_STYLES[course.status] || STATUS_STYLES['Đang học'];

  return (
    <TouchableOpacity
      style={[styles.card, SHADOWS.card]}
      activeOpacity={0.86}
      onPress={() => onPress(course)}
    >
      {/* Thanh nhấn màu bên trái */}
      <View
        style={[styles.accentStrip, { backgroundColor: course.accentColor }]}
      />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={styles.leftMeta}>
            <View
              style={[styles.iconBox, { backgroundColor: course.softBg }]}
            >
              <Text style={styles.icon}>{course.icon}</Text>
            </View>
            <View style={styles.codePill}>
              <Text style={[styles.codeText, { color: course.accentColor }]}>
                {course.code}
              </Text>
            </View>
            <Text style={styles.creditText}>{course.credits} TC</Text>
          </View>

          <View
            style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}
          >
            <Text style={[styles.statusText, { color: statusStyle.text }]}>
              {course.status}
            </Text>
          </View>
        </View>

        <Text style={styles.title} numberOfLines={1}>
          {course.title}
        </Text>
        <Text style={styles.instructor} numberOfLines={1}>
          {course.instructor} · {course.room}
        </Text>

        {/* Thanh tiến độ bài học */}
        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={styles.scheduleText}>{course.schedule}</Text>
            <Text style={[styles.percentText, { color: course.accentColor }]}>
              {done}/{total} bài · {percent}%
            </Text>
          </View>
          <View style={styles.track}>
            <View
              style={[
                styles.fill,
                { width: `${percent}%`, backgroundColor: course.accentColor },
              ]}
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default CourseCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
    overflow: 'hidden',
  },
  accentStrip: {
    width: 5,
  },
  content: {
    flex: 1,
    padding: 14,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  leftMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  iconBox: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 15,
  },
  codePill: {
    backgroundColor: COLORS.surfaceMuted,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 7,
  },
  codeText: {
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  creditText: {
    color: COLORS.inkMuted,
    fontSize: 11,
    fontWeight: '700',
  },
  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  statusText: {
    fontSize: 10.5,
    fontWeight: '800',
  },
  title: {
    color: COLORS.ink,
    fontSize: 15.5,
    fontWeight: '900',
    letterSpacing: -0.2,
  },
  instructor: {
    color: COLORS.inkSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  progressSection: {
    marginTop: 10,
    paddingTop: 9,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceMuted,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  scheduleText: {
    color: COLORS.inkMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  percentText: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  track: {
    height: 6,
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: 999,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 999,
  },
});
