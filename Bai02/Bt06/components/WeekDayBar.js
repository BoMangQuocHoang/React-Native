import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, SHADOWS } from '../styles/theme';

const WeekDayBar = ({ days, selectedDayKey, scheduleByDay, onSelectDay }) => {
  return (
    <View style={styles.section}>
      <View style={styles.labelRow}>
        <Text style={styles.sectionTitle}>Lịch trong tuần (7 ngày)</Text>
        <Text style={styles.sectionHint}>Chạm để đổi ngày</Text>
      </View>

      {/* Hàng ngang hiển thị đủ 7 ngày trong tuần */}
      <View style={styles.daysRow}>
        {days.map((day) => {
          const isActive = day.key === selectedDayKey;
          const count = (scheduleByDay[day.key] || []).length;
          const isOff = count === 0;

          return (
            <TouchableOpacity
              key={day.key}
              activeOpacity={0.82}
              onPress={() => onSelectDay(day.key)}
              style={[
                styles.dayChip,
                SHADOWS.card,
                isActive && styles.dayChipActive,
                isOff && !isActive && styles.dayChipOff,
              ]}
            >
              <Text
                style={[
                  styles.shortLabel,
                  isActive && styles.textActiveMuted,
                  isOff && !isActive && { color: COLORS.inkMuted },
                ]}
              >
                {day.shortLabel}
              </Text>

              <Text
                style={[
                  styles.dateNum,
                  isActive && styles.textActiveWhite,
                  isOff && !isActive && { color: COLORS.inkSecondary },
                ]}
              >
                {day.dateNum}
              </Text>

              <View
                style={[
                  styles.countPill,
                  isActive
                    ? styles.countPillActive
                    : isOff
                    ? styles.countPillOff
                    : styles.countPillHas,
                ]}
              >
                <Text
                  style={[
                    styles.countText,
                    isActive
                      ? { color: COLORS.navy }
                      : isOff
                      ? { color: COLORS.inkMuted }
                      : { color: '#4F46E5' },
                  ]}
                >
                  {count > 0 ? `${count}` : 'Nghỉ'}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default WeekDayBar;

const styles = StyleSheet.create({
  section: {
    gap: 8,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.ink,
  },
  sectionHint: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.inkMuted,
  },
  daysRow: {
    flexDirection: 'row',
    gap: 6,
  },
  dayChip: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 9,
    paddingHorizontal: 2,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },
  dayChipActive: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
    transform: [{ translateY: -2 }],
  },
  dayChipOff: {
    backgroundColor: '#F1F5F9',
  },
  shortLabel: {
    fontSize: 10.5,
    fontWeight: '800',
    color: COLORS.inkSecondary,
  },
  dateNum: {
    fontSize: 14.5,
    fontWeight: '900',
    color: COLORS.ink,
  },
  textActiveMuted: {
    color: '#A5B4FC',
  },
  textActiveWhite: {
    color: '#FFFFFF',
  },
  countPill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    minWidth: 24,
    alignItems: 'center',
  },
  countPillHas: {
    backgroundColor: '#EEF2FF',
  },
  countPillOff: {
    backgroundColor: '#E2E8F0',
  },
  countPillActive: {
    backgroundColor: '#A5B4FC',
  },
  countText: {
    fontSize: 9.5,
    fontWeight: '900',
  },
});
