import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, SHADOWS } from '../styles/theme';

const MENU_ITEMS = [
  { id: 'home', icon: '🏠', label: 'Trang chủ' },
  { id: 'courses', icon: '📚', label: 'Môn học' },
  { id: 'schedule', icon: '📅', label: 'Lịch học' },
  { id: 'profile', icon: '👤', label: 'Hồ sơ' },
];

const BottomMenu = ({ activeTab, onSelectTab, courseCount = 0 }) => {
  return (
    <View style={styles.outer}>
      <View style={[styles.dock, SHADOWS.floatingBar]}>
        {MENU_ITEMS.map((item) => {
          const active = activeTab === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.tabBtn, active && styles.tabBtnActive]}
              activeOpacity={0.85}
              onPress={() => onSelectTab(item.id)}
            >
              <View style={styles.iconRow}>
                <Text style={styles.icon}>{item.icon}</Text>
                {item.id === 'courses' && courseCount > 0 && !active && (
                  <View style={styles.countDot}>
                    <Text style={styles.countText}>{courseCount}</Text>
                  </View>
                )}
              </View>
              <Text style={[styles.label, active && styles.labelActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default BottomMenu;

const styles = StyleSheet.create({
  outer: {
    backgroundColor: COLORS.canvas,
    paddingHorizontal: 14,
    paddingTop: 6,
    paddingBottom: 14,
  },
  dock: {
    flexDirection: 'row',
    backgroundColor: COLORS.emeraldDark,
    borderRadius: 26,
    padding: 6,
    gap: 4,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 20,
  },
  tabBtnActive: {
    backgroundColor: COLORS.limeAccent,
  },
  iconRow: {
    position: 'relative',
  },
  icon: {
    fontSize: 16,
  },
  countDot: {
    position: 'absolute',
    top: -4,
    right: -10,
    minWidth: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: COLORS.limeAccent,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  countText: {
    color: COLORS.ink,
    fontSize: 9,
    fontWeight: '900',
  },
  label: {
    color: '#CBE3D9',
    fontSize: 10.5,
    fontWeight: '700',
    marginTop: 2,
  },
  labelActive: {
    color: COLORS.ink,
    fontWeight: '900',
  },
});
