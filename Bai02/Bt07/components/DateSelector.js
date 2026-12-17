import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS, SHADOWS } from '../styles/theme';

const DateSelector = ({ dates, selectedDateId, onSelectDate }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {dates.map((item) => {
        const isActive = item.id === selectedDateId;

        return (
          <Pressable
            key={item.id}
            onPress={() => onSelectDate && onSelectDate(item.id)}
            style={({ pressed }) => [
              styles.chip,
              SHADOWS.card,
              isActive && styles.chipActive,
              pressed && styles.chipPressed,
            ]}
          >
            <Text style={[styles.weekday, isActive && styles.textActiveMuted]}>
              {item.weekday}
            </Text>
            <Text style={[styles.dayNum, isActive && styles.textActiveWhite]}>
              {item.dayNum}
            </Text>
            <Text style={[styles.monthLabel, isActive && styles.textActiveMuted]}>
              {item.monthLabel}
            </Text>
            <View
              style={[
                styles.slotBadge,
                isActive ? styles.slotBadgeActive : styles.slotBadgeIdle,
              ]}
            >
              <Text
                style={[
                  styles.slotBadgeText,
                  isActive && styles.slotBadgeTextActive,
                ]}
              >
                {item.availableSlots} trống
              </Text>
            </View>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

export default DateSelector;

const styles = StyleSheet.create({
  row: {
    paddingVertical: 4,
    paddingRight: 8,
    gap: 10,
  },
  chip: {
    width: 82,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 16,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primaryDark,
    transform: [{ translateY: -2 }],
  },
  chipPressed: {
    opacity: 0.88,
  },
  weekday: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.inkMuted,
  },
  dayNum: {
    fontSize: 21,
    fontWeight: '900',
    color: COLORS.ink,
    marginTop: 4,
  },
  monthLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.inkSecondary,
    marginBottom: 8,
  },
  textActiveMuted: {
    color: '#CCFBF1',
  },
  textActiveWhite: {
    color: '#FFFFFF',
  },
  slotBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  slotBadgeIdle: {
    backgroundColor: COLORS.primarySoft,
  },
  slotBadgeActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  slotBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  slotBadgeTextActive: {
    color: '#FFFFFF',
  },
});
