import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { COLORS, SHADOWS } from '../styles/theme';

const CAMPUS_PHOTO = require('../assets/campus_header.jpg');

const Header = ({ student, selectedDay, classCount, totalWeekClasses }) => {
  return (
    <View style={[styles.heroCard, SHADOWS.hero]}>
      {/* Ảnh nền khuôn viên đại học chân thực có lớp phủ tối dễ đọc */}
      <Image source={CAMPUS_PHOTO} style={styles.bgPhoto} resizeMode="cover" />
      <View style={styles.scrim} />

      <View style={styles.topRow}>
        <View style={styles.appBadge}>
          <Text style={styles.appBadgeText}>📅 {student.appName.toUpperCase()}</Text>
        </View>
        <View style={styles.classBadge}>
          <Text style={styles.classBadgeText}>{student.className}</Text>
        </View>
      </View>

      <View style={styles.mainRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{student.initials}</Text>
        </View>

        <View style={styles.infoCol}>
          <Text style={styles.appSub}>{student.appSubtitle}</Text>
          <Text style={styles.studentName}>{student.fullName}</Text>
          <Text style={styles.studentMeta}>
            MSSV: {student.studentId} · {student.major}
          </Text>
        </View>
      </View>

      <View style={styles.summaryBar}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryVal}>
            {selectedDay.fullName} ({selectedDay.dateNum}/12)
          </Text>
          <Text style={styles.summaryLbl}>Ngày đang xem</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.summaryItem}>
          <Text style={[styles.summaryVal, { color: '#6EE7B7' }]}>
            {classCount} buổi học
          </Text>
          <Text style={styles.summaryLbl}>Lịch trong ngày</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.summaryItem}>
          <Text style={[styles.summaryVal, { color: '#FDE68A' }]}>
            {totalWeekClasses} buổi
          </Text>
          <Text style={styles.summaryLbl}>Tổng cả tuần</Text>
        </View>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  heroCard: {
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: COLORS.navy,
    padding: 16,
    position: 'relative',
  },
  bgPhoto: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.78)',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  appBadge: {
    backgroundColor: 'rgba(79, 70, 229, 0.9)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  appBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  classBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  classBadgeText: {
    color: '#F8FAFC',
    fontSize: 11,
    fontWeight: '800',
  },
  mainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 17,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#A5B4FC',
  },
  avatarText: {
    color: COLORS.navy,
    fontSize: 17,
    fontWeight: '900',
  },
  infoCol: {
    flex: 1,
  },
  appSub: {
    color: '#CBD5E1',
    fontSize: 11,
    fontWeight: '600',
  },
  studentName: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
    marginTop: 2,
  },
  studentMeta: {
    color: '#94A3B8',
    fontSize: 11.5,
    fontWeight: '600',
    marginTop: 2,
  },
  summaryBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    borderRadius: 15,
    paddingVertical: 9,
    paddingHorizontal: 8,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryVal: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '800',
  },
  summaryLbl: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
  },
});
