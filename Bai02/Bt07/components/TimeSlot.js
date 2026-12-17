import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, SHADOWS } from '../styles/theme';

const TimeSlot = ({ slots, selectedTimeId, onSelectTime }) => {
  return (
    <View style={styles.grid}>
      {slots.map((slot) => {
        const isSelected = slot.id === selectedTimeId;
        const isDisabled = !slot.available;

        return (
          <Pressable
            key={slot.id}
            disabled={isDisabled}
            onPress={() => onSelectTime && onSelectTime(slot.id)}
            style={({ pressed }) => [
              styles.slotBtn,
              !isDisabled && SHADOWS.card,
              isSelected && styles.slotSelected,
              isDisabled && styles.slotDisabled,
              pressed && !isDisabled && styles.slotPressed,
            ]}
          >
            <Text
              style={[
                styles.timeText,
                isSelected && styles.timeTextSelected,
                isDisabled && styles.timeTextDisabled,
              ]}
            >
              {isSelected ? `✓ ${slot.time}` : slot.time}
            </Text>
            <Text
              style={[
                styles.periodText,
                isSelected && styles.periodTextSelected,
                isDisabled && styles.periodTextDisabled,
              ]}
            >
              {isDisabled ? 'Đã kín' : slot.period}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

export default TimeSlot;

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  slotBtn: {
    width: '23%',
    minWidth: 74,
    flexGrow: 1,
    paddingVertical: 11,
    paddingHorizontal: 8,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  slotSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primaryDark,
  },
  slotDisabled: {
    backgroundColor: COLORS.surfaceMuted,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    opacity: 0.65,
  },
  slotPressed: {
    transform: [{ scale: 0.96 }],
    opacity: 0.9,
  },
  timeText: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.ink,
  },
  timeTextSelected: {
    color: '#FFFFFF',
  },
  timeTextDisabled: {
    color: COLORS.inkMuted,
    textDecorationLine: 'line-through',
  },
  periodText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  periodTextSelected: {
    color: '#CCFBF1',
  },
  periodTextDisabled: {
    color: COLORS.danger,
  },
});
