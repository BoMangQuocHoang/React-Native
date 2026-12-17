import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { TRAVELER_PROFILE } from '../data/destinations';
import { useTravel } from '../context/TravelContext';
import { COLORS } from '../styles/theme';

const DRAWER_ITEMS = [
  {
    route: 'MainApp',
    label: 'Khám phá & Trang chủ',
    subtitle: 'Trang chủ, Yêu thích & Cá nhân',
    icon: 'compass-outline',
  },
  {
    route: 'About',
    label: 'Giới thiệu',
    subtitle: 'Về TravellingApp & Hành trình',
    icon: 'information-circle-outline',
  },
  {
    route: 'Settings',
    label: 'Cài đặt',
    subtitle: 'Tiền tệ, thông báo & bản đồ',
    icon: 'settings-outline',
  },
  {
    route: 'Contact',
    label: 'Liên hệ',
    subtitle: 'Hỗ trợ 24/7 & Thông tin sinh viên',
    icon: 'mail-outline',
  },
];

const CustomDrawerContent = (props) => {
  const { state, navigation } = props;
  const activeRouteName = state.routes[state.index]?.name;
  const { favoriteIds } = useTravel();

  return (
    <View style={styles.root}>
      <View style={styles.headerCard}>
        <View style={styles.brandRow}>
          <View style={styles.logoCircle}>
            <Ionicons name="airplane" size={18} color="#FFFFFF" />
          </View>
          <View>
            <Text style={styles.brandTitle}>TravellingApp</Text>
            <Text style={styles.brandSub}>WanderViet Luxury · 2026</Text>
          </View>
        </View>

        <View style={styles.userRow}>
          <Image source={TRAVELER_PROFILE.avatar} style={styles.avatar} />
          <View style={styles.userMeta}>
            <Text style={styles.userName}>{TRAVELER_PROFILE.fullName}</Text>
            <Text style={styles.userCode}>
              {TRAVELER_PROFILE.studentId} · {favoriteIds.length} yêu thích
            </Text>
          </View>
        </View>
      </View>

      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.scrollBody}
      >
        <Text style={styles.sectionLabel}>ĐIỀU HƯỚNG CHÍNH</Text>

        {DRAWER_ITEMS.map((item) => {
          const isActive = activeRouteName === item.route;
          return (
            <Pressable
              key={item.route}
              onPress={() => navigation.navigate(item.route)}
              style={({ pressed }) => [
                styles.menuItem,
                isActive && styles.menuItemActive,
                pressed && styles.menuItemPressed,
              ]}
            >
              <View
                style={[
                  styles.menuIconWrap,
                  isActive && styles.menuIconWrapActive,
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={20}
                  color={isActive ? '#FFFFFF' : COLORS.primary}
                />
              </View>

              <View style={styles.menuTextCol}>
                <Text
                  style={[styles.menuLabel, isActive && styles.menuLabelActive]}
                >
                  {item.label}
                </Text>
                <Text style={styles.menuSub} numberOfLines={1}>
                  {item.subtitle}
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={16}
                color={isActive ? COLORS.primary : COLORS.inkMuted}
              />
            </Pressable>
          );
        })}
      </DrawerContentScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerTitle}>Bài tập 8 · React Native</Text>
        <Text style={styles.footerSub}>
          Tab + Drawer + Stack Navigation · FlatList
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  headerCard: {
    backgroundColor: COLORS.primaryDark,
    paddingTop: 48,
    paddingBottom: 20,
    paddingHorizontal: 18,
    borderBottomRightRadius: 24,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  logoCircle: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  brandTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  brandSub: {
    color: '#B3DCD6',
    fontSize: 11,
    fontWeight: '600',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: 10,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  userMeta: {
    flex: 1,
    marginLeft: 10,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  userCode: {
    color: '#D1FAE5',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  scrollBody: {
    paddingTop: 14,
    paddingHorizontal: 14,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: COLORS.inkMuted,
    marginLeft: 6,
    marginBottom: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 16,
    marginBottom: 8,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  menuItemActive: {
    backgroundColor: COLORS.primarySoft,
    borderColor: COLORS.primaryBorder,
  },
  menuItemPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.985 }],
  },
  menuIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuIconWrapActive: {
    backgroundColor: COLORS.primary,
  },
  menuTextCol: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.ink,
  },
  menuLabelActive: {
    color: COLORS.primaryDark,
  },
  menuSub: {
    fontSize: 11,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  footer: {
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  footerTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.ink,
  },
  footerSub: {
    fontSize: 11,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
});

export default CustomDrawerContent;
