import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { getGreetingByHour } from '../data/courses';
import { COLORS, SHADOWS } from '../styles/theme';

const Header = ({
  student,
  searchText,
  onChangeSearch,
  notificationCount = 2,
  onPressNotification,
}) => {
  const greeting = getGreetingByHour();

  return (
    <View style={styles.wrapper}>
      {/* Thanh thương hiệu phía trên */}
      <View style={styles.topRow}>
        <View style={styles.brandGroup}>
          <View style={styles.brandDot} />
          <Text style={styles.brandName}>LearningApp</Text>
          <View style={styles.semesterPill}>
            <Text style={styles.semesterText}>{student.semester}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.bellBtn, SHADOWS.card]}
          onPress={onPressNotification}
          activeOpacity={0.85}
        >
          <Text style={styles.bellIcon}>🔔</Text>
          {notificationCount > 0 && (
            <View style={styles.bellBadge}>
              <Text style={styles.bellBadgeText}>{notificationCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Thẻ Hero thông tin sinh viên phong cách Emerald */}
      <View style={[styles.heroCard, SHADOWS.hero]}>
        <View style={styles.decorRingLarge} />
        <View style={styles.decorRingSmall} />

        <View style={styles.heroTop}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{student.initials}</Text>
            </View>
            <View style={styles.onlineDot} />
          </View>

          <View style={styles.studentTextCol}>
            <View style={styles.greetingPill}>
              <Text style={styles.greetingText}>👋 {greeting}</Text>
            </View>
            <Text style={styles.studentName}>{student.fullName}</Text>
            <Text style={styles.studentSub}>
              {student.major} · Lớp {student.className}
            </Text>
          </View>
        </View>

        <View style={styles.metaBar}>
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>MSSV</Text>
            <Text style={styles.metaValue}>{student.studentId}</Text>
          </View>
          <View style={styles.metaDivider} />
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>GPA</Text>
            <Text style={styles.metaValue}>{student.gpa} / 4.0</Text>
          </View>
          <View style={styles.metaDivider} />
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>Xếp loại</Text>
            <Text style={[styles.metaValue, { color: COLORS.limeAccent }]}>
              {student.rankLabel}
            </Text>
          </View>
        </View>
      </View>

      {/* Thanh tìm kiếm môn học */}
      <View style={[styles.searchBox, SHADOWS.card]}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          value={searchText}
          onChangeText={onChangeSearch}
          placeholder="Tìm môn học, mã môn hoặc giảng viên..."
          placeholderTextColor={COLORS.inkMuted}
        />
        {searchText.length > 0 && (
          <TouchableOpacity onPress={() => onChangeSearch('')}>
            <Text style={styles.clearBtn}>✕</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  wrapper: {
    paddingTop: 42,
    paddingHorizontal: 16,
    paddingBottom: 6,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.emeraldDark,
  },
  brandName: {
    fontSize: 19,
    fontWeight: '900',
    color: COLORS.ink,
    letterSpacing: -0.3,
  },
  semesterPill: {
    backgroundColor: COLORS.surfaceMuted,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  semesterText: {
    color: COLORS.inkSecondary,
    fontSize: 10.5,
    fontWeight: '700',
  },
  bellBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  bellIcon: {
    fontSize: 16,
  },
  bellBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: COLORS.rose,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.surface,
  },
  bellBadgeText: {
    color: '#FFFFFF',
    fontSize: 9.5,
    fontWeight: '900',
  },
  heroCard: {
    backgroundColor: COLORS.emeraldDark,
    borderRadius: 24,
    padding: 18,
    overflow: 'hidden',
    position: 'relative',
  },
  decorRingLarge: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 22,
    borderColor: 'rgba(200, 241, 105, 0.08)',
    top: -65,
    right: -45,
  },
  decorRingSmall: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    bottom: -30,
    left: -20,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.emeraldMid,
    borderWidth: 2,
    borderColor: COLORS.limeAccent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: COLORS.limeAccent,
    borderWidth: 2,
    borderColor: COLORS.emeraldDark,
  },
  studentTextCol: {
    flex: 1,
  },
  greetingPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(200, 241, 105, 0.16)',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
    marginBottom: 5,
  },
  greetingText: {
    color: COLORS.limeAccent,
    fontSize: 11,
    fontWeight: '800',
  },
  studentName: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
    letterSpacing: -0.2,
  },
  studentSub: {
    color: '#CBE3D9',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  metaBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: 14,
  },
  metaItem: {
    flex: 1,
    alignItems: 'center',
  },
  metaLabel: {
    color: '#A7C7BA',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  metaValue: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '800',
    marginTop: 2,
  },
  metaDivider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    paddingHorizontal: 14,
    height: 44,
    marginTop: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: COLORS.ink,
    fontSize: 13.5,
    fontWeight: '500',
  },
  clearBtn: {
    color: COLORS.inkMuted,
    fontSize: 14,
    fontWeight: '700',
    paddingLeft: 8,
  },
});
