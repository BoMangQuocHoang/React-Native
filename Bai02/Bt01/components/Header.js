import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SHADOWS } from '../styles/theme';

const Header = ({
  theme,
  onOpenQuickStart,
  onCycleTheme,
  onOpenAddStory,
  sleepMinutes,
}) => {
  return (
    <View
      style={[
        styles.header,
        { backgroundColor: theme.bg, borderBottomColor: theme.border },
      ]}
    >
      <View style={styles.leftCol}>
        <View style={[styles.avatar, { borderColor: theme.accent }]}>
          <Text style={styles.avatarText}>QH</Text>
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.brandRow}>
            <Text style={[styles.brand, { color: theme.text }]}>Donghua</Text>
            <Text style={[styles.brandAccent, { color: theme.accent }]}>
              {' '}
              Novel
            </Text>
            <View
              style={[
                styles.v2Badge,
                {
                  backgroundColor: theme.accentSoft,
                  borderColor: theme.accent,
                },
              ]}
            >
              <Text style={[styles.v2Text, { color: theme.accent }]}>
                MyApp_V2
              </Text>
            </View>
          </View>
          <Text style={[styles.subTag, { color: theme.textMuted }]}>
            {theme.name.toUpperCase()} · AUDIO AI
          </Text>
        </View>
      </View>

      <View style={styles.actionsRow}>
        {sleepMinutes > 0 && (
          <View style={styles.timerChip}>
            <Text style={styles.timerText}>🌙 {sleepMinutes}p</Text>
          </View>
        )}
        <TouchableOpacity
          style={[
            styles.addBtn,
            SHADOWS.card,
            { backgroundColor: theme.accent },
          ]}
          onPress={onOpenAddStory}
        >
          <Text style={styles.addText}>+ Thêm</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.iconBtn,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
          onPress={onCycleTheme}
        >
          <Text style={styles.iconText}>🎨</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.vipBtn} onPress={onOpenQuickStart}>
          <Text style={styles.vipText}>VIP</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    paddingTop: 42,
    paddingBottom: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
  },
  leftCol: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1e293b',
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 12.5,
    fontWeight: '900',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brand: {
    fontSize: 17,
    fontWeight: '900',
  },
  brandAccent: {
    fontSize: 17,
    fontWeight: '900',
  },
  v2Badge: {
    marginLeft: 6,
    borderWidth: 1,
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 6,
  },
  v2Text: {
    fontSize: 9.5,
    fontWeight: '800',
  },
  subTag: {
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.7,
    marginTop: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  timerChip: {
    backgroundColor: '#1e1b4b',
    borderWidth: 1,
    borderColor: '#6366f1',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 999,
  },
  timerText: {
    color: '#c7d2fe',
    fontSize: 10,
    fontWeight: '700',
  },
  addBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  addText: {
    color: '#0f172a',
    fontSize: 11,
    fontWeight: '900',
  },
  iconBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 14,
  },
  vipBtn: {
    borderWidth: 1,
    borderColor: '#fbbf24',
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 7,
    backgroundColor: 'rgba(251, 191, 36, 0.14)',
  },
  vipText: {
    color: '#fbbf24',
    fontSize: 10.5,
    fontWeight: '900',
  },
});
