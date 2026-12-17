import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import TravelHeader from '../components/TravelHeader';
import ProfileInfo from '../components/ProfileInfo';
import { DESTINATIONS, TRAVELER_PROFILE } from '../data/destinations';
import { useTravel } from '../context/TravelContext';
import { COLORS, SHADOWS } from '../styles/theme';

const ProfileScreen = ({ navigation }) => {
  const { favoriteIds, visitedIds } = useTravel();
  const drawerNav = navigation.getParent();

  const openDrawer = () => {
    drawerNav?.openDrawer?.();
  };

  const quickMenu = [
    {
      title: 'Giới thiệu TravellingApp',
      subtitle: 'Kiến trúc Navigation & thông tin phiên bản',
      icon: 'information-circle-outline',
      route: 'About',
    },
    {
      title: 'Cài đặt ứng dụng',
      subtitle: 'Đổi đơn vị tiền tệ VNĐ/USD, bản đồ ngoại tuyến',
      icon: 'settings-outline',
      route: 'Settings',
    },
    {
      title: 'Liên hệ & Hỗ trợ 24/7',
      subtitle: 'Gửi yêu cầu tư vấn tour hoặc liên hệ sinh viên',
      icon: 'mail-outline',
      route: 'Contact',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <TravelHeader
          eyebrow="HỒ SƠ CÁ NHÂN"
          title="Thông tin Thành viên"
          subtitle="Quản lý hành trình & tùy chọn tài khoản"
          onOpenDrawer={openDrawer}
          rightBadgeCount={favoriteIds.length}
          onPressRight={() => navigation.navigate('FavoritesTab')}
          showAvatar={false}
        />

        <View style={styles.body}>
          <ProfileInfo
            profile={TRAVELER_PROFILE}
            favoritesCount={favoriteIds.length}
            visitedCount={visitedIds.length}
          />

          {/* Upcoming Trip Highlight */}
          <Pressable
            onPress={() =>
              navigation.navigate('DestinationDetail', {
                destination: DESTINATIONS[0],
              })
            }
            style={({ pressed }) => [
              styles.tripCard,
              SHADOWS.card,
              pressed && styles.pressed,
            ]}
          >
            <Image
              source={DESTINATIONS[0].image}
              style={styles.tripThumb}
              resizeMode="cover"
            />
            <View style={styles.tripBody}>
              <Text style={styles.tripEyebrow}>CHUYẾN ĐI SẮP TỚI</Text>
              <Text style={styles.tripTitle}>{TRAVELER_PROFILE.upcomingTrip}</Text>
              <Text style={styles.tripSub}>
                Du thuyền 5★ · Nhấn để xem lại lịch trình chi tiết
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.primary} />
          </Pressable>

          {/* Drawer Shortcuts */}
          <Text style={styles.sectionTitle}>TIỆN ÍCH & ĐIỀU HƯỚNG DRAWER</Text>

          <View style={[styles.menuCard, SHADOWS.card]}>
            {quickMenu.map((item, idx) => (
              <Pressable
                key={item.route}
                onPress={() => drawerNav?.navigate?.(item.route)}
                style={({ pressed }) => [
                  styles.menuRow,
                  idx < quickMenu.length - 1 && styles.menuRowBorder,
                  pressed && styles.menuRowPressed,
                ]}
              >
                <View style={styles.menuIconWrap}>
                  <Ionicons name={item.icon} size={19} color={COLORS.primary} />
                </View>
                <View style={styles.menuTextCol}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSub}>{item.subtitle}</Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={17}
                  color={COLORS.inkMuted}
                />
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  body: {
    paddingHorizontal: 18,
  },
  tripCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    marginBottom: 20,
  },
  pressed: {
    transform: [{ scale: 0.985 }],
  },
  tripThumb: {
    width: 64,
    height: 64,
    borderRadius: 14,
  },
  tripBody: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  tripEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.9,
    color: COLORS.accent,
  },
  tripTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.ink,
    marginTop: 2,
  },
  tripSub: {
    fontSize: 11,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    color: COLORS.inkMuted,
    marginBottom: 10,
    marginLeft: 4,
  },
  menuCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },
  menuRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuRowPressed: {
    backgroundColor: COLORS.canvas,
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
  menuTextCol: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.ink,
  },
  menuSub: {
    fontSize: 11,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
});

export default ProfileScreen;
