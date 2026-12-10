import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SHADOWS } from '../styles/theme';

const TABS = [
  { id: 'explore', icon: '🏠', label: 'Trang chủ' },
  { id: 'library', icon: '📖', label: 'Thư viện' },
  { id: 'create', icon: '✨', label: 'Sáng tác AI' },
  { id: 'profile', icon: '⚙️', label: 'Cài đặt' },
];

const FooterNav = ({ theme, activeTab, libraryCount = 0, onSelectTab }) => {
  return (
    <View style={[styles.outer, { backgroundColor: theme.bg }]}>
      <View
        style={[
          styles.pillNav,
          SHADOWS.floating,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              style={[
                styles.tabBtn,
                active && { backgroundColor: theme.accentSoft },
              ]}
              onPress={() => onSelectTab(tab.id)}
            >
              <View style={styles.iconWrap}>
                <Text style={styles.icon}>{tab.icon}</Text>
                {tab.id === 'library' && libraryCount > 0 && (
                  <View
                    style={[styles.badge, { backgroundColor: theme.accent }]}
                  >
                    <Text style={styles.badgeText}>{libraryCount}</Text>
                  </View>
                )}
              </View>
              <Text
                style={[
                  styles.label,
                  { color: active ? theme.accent : theme.textMuted },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default FooterNav;

const styles = StyleSheet.create({
  outer: {
    paddingHorizontal: 12,
    paddingTop: 6,
    paddingBottom: 12,
  },
  pillNav: {
    flexDirection: 'row',
    borderRadius: 24,
    padding: 5,
    borderWidth: 1,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 7,
    borderRadius: 19,
  },
  iconWrap: {
    position: 'relative',
  },
  icon: {
    fontSize: 16,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -10,
    minWidth: 15,
    height: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: '#0f172a',
    fontSize: 9,
    fontWeight: '900',
  },
  label: {
    fontSize: 10.5,
    fontWeight: '700',
    marginTop: 2,
  },
});
