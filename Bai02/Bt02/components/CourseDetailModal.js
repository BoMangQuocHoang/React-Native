import React from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { getCourseProgress } from '../data/courses';
import { COLORS, SHADOWS } from '../styles/theme';

const CourseDetailModal = ({ visible, course, onClose, onToggleLesson }) => {
  if (!course) return null;

  const { done, total, percent } = getCourseProgress(course);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          {/* Header màu nhấn theo môn */}
          <View
            style={[styles.hero, { backgroundColor: course.accentColor }]}
          >
            <View style={styles.heroTop}>
              <View style={styles.codePill}>
                <Text style={styles.codeText}>
                  {course.icon} {course.code} · {course.credits} Tín chỉ
                </Text>
              </View>
              <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.title}>{course.title}</Text>
            <Text style={styles.instructor}>
              {course.instructor} · {course.room}
            </Text>
            <Text style={styles.schedule}>{course.schedule}</Text>

            <View style={styles.progressBox}>
              <View style={styles.progressRow}>
                <Text style={styles.progressLabel}>Tiến độ hoàn thành</Text>
                <Text style={styles.progressPercent}>
                  {done}/{total} bài ({percent}%)
                </Text>
              </View>
              <View style={styles.track}>
                <View style={[styles.fill, { width: `${percent}%` }]} />
              </View>
            </View>
          </View>

          <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
            <Text style={styles.sectionTitle}>
              DANH SÁCH BÀI HỌC (CHẠM ĐỂ ĐÁNH DẤU)
            </Text>
            {course.lessons.map((lesson) => (
              <TouchableOpacity
                key={lesson.id}
                style={[
                  styles.lessonRow,
                  SHADOWS.card,
                  lesson.done && styles.lessonRowDone,
                ]}
                activeOpacity={0.85}
                onPress={() => onToggleLesson(course.id, lesson.id)}
              >
                <View
                  style={[
                    styles.checkbox,
                    lesson.done && {
                      backgroundColor: course.accentColor,
                      borderColor: course.accentColor,
                    },
                  ]}
                >
                  {lesson.done && <Text style={styles.checkMark}>✓</Text>}
                </View>
                <Text
                  style={[
                    styles.lessonTitle,
                    lesson.done && styles.lessonTitleDone,
                  ]}
                >
                  {lesson.title}
                </Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              style={[styles.doneBtn, { backgroundColor: course.accentColor }]}
              onPress={onClose}
            >
              <Text style={styles.doneBtnText}>Hoàn tất & Quay lại</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default CourseDetailModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 30, 26, 0.58)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: COLORS.canvas,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: '86%',
    overflow: 'hidden',
  },
  hero: {
    padding: 20,
    paddingBottom: 22,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  codePill: {
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  codeText: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: '800',
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '900',
  },
  instructor: {
    color: 'rgba(255, 255, 255, 0.88)',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 4,
  },
  schedule: {
    color: 'rgba(255, 255, 255, 0.78)',
    fontSize: 12,
    marginTop: 2,
  },
  progressBox: {
    marginTop: 14,
    backgroundColor: 'rgba(0, 0, 0, 0.16)',
    borderRadius: 14,
    padding: 12,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressLabel: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: '700',
  },
  progressPercent: {
    color: COLORS.limeAccent,
    fontSize: 12,
    fontWeight: '900',
  },
  track: {
    height: 7,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    borderRadius: 999,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: COLORS.limeAccent,
    borderRadius: 999,
  },
  body: {
    padding: 18,
  },
  sectionTitle: {
    color: COLORS.inkMuted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 15,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 12,
  },
  lessonRowDone: {
    backgroundColor: '#F2F7F4',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: COLORS.inkMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },
  lessonTitle: {
    flex: 1,
    color: COLORS.ink,
    fontSize: 13.5,
    fontWeight: '700',
  },
  lessonTitleDone: {
    color: COLORS.inkSecondary,
    textDecorationLine: 'line-through',
  },
  doneBtn: {
    marginTop: 8,
    marginBottom: 24,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  doneBtnText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '900',
  },
});
