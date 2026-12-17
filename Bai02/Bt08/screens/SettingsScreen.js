import React from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import TravelHeader from '../components/TravelHeader';
import { useTravel } from '../context/TravelContext';
import { COLORS, SHADOWS } from '../styles/theme';

const SettingsScreen = ({ navigation }) => {
  const { settings, updateSetting, favoriteIds, clearFavorites } = useTravel();

  const settingRows = [
    {
      key: 'currencyUSD',
      title: 'Hiển thị chi phí theo USD ($)',
      subtitle: 'Tự động quy đổi giá tour từ VNĐ sang USD trên toàn ứng dụng',
      icon: 'cash-outline',
    },
    {
      key: 'notifications',
      title: 'Thông báo ưu đãi mùa du lịch',
      subtitle: 'Nhận thông tin thời tiết đẹp và vé máy bay giá tốt',
      icon: 'notifications-outline',
    },
    {
      key: 'offlineMaps',
      title: 'Lưu bản đồ xem ngoại tuyến',
      subtitle: 'Tự động đồng bộ bản đồ khu vực vùng núi & hải đảo',
      icon: 'cloud-download-outline',
    },
    {
      key: 'highContrastBadges',
      title: 'Hiển thị huy hiệu nổi bật',
      subtitle: 'Tăng độ rõ nhãn Di sản UNESCO & Đánh giá trên thẻ',
      icon: 'sparkles-outline',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <TravelHeader
          eyebrow="DRAWER · CÀI ĐẶT"
          title="Cài đặt Hệ thống"
          subtitle="Tùy chỉnh hiển thị & trải nghiệm du lịch"
          onOpenDrawer={() => navigation.openDrawer()}
          showAvatar={false}
        />

        <View style={styles.body}>
          <Text style={styles.sectionLabel}>TÙY CHỌN HIỂN THỊ & DỮ LIỆU</Text>

          <View style={[styles.card, SHADOWS.card]}>
            {settingRows.map((row, idx) => (
              <View
                key={row.key}
                style={[
                  styles.settingRow,
                  idx < settingRows.length - 1 && styles.rowDivider,
                ]}
              >
                <View style={styles.iconWrap}>
                  <Ionicons name={row.icon} size={19} color={COLORS.primary} />
                </View>

                <View style={styles.textCol}>
                  <Text style={styles.rowTitle}>{row.title}</Text>
                  <Text style={styles.rowSub}>{row.subtitle}</Text>
                </View>

                <Switch
                  value={settings[row.key]}
                  onValueChange={(val) => updateSetting(row.key, val)}
                  trackColor={{ false: COLORS.border, true: COLORS.primaryBorder }}
                  thumbColor={settings[row.key] ? COLORS.primary : '#F4F4F5'}
                />
              </View>
            ))}
          </View>

          <Text style={styles.sectionLabel}>QUẢN LÝ BỘ SƯU TẬP</Text>

          <View style={[styles.dangerCard, SHADOWS.card]}>
            <View style={styles.dangerInfo}>
              <Text style={styles.dangerTitle}>
                Địa điểm yêu thích hiện tại: {favoriteIds.length}
              </Text>
              <Text style={styles.dangerSub}>
                Xóa toàn bộ danh sách yêu thích để bắt đầu lựa chọn lại từ đầu.
              </Text>
            </View>

            <Pressable
              onPress={clearFavorites}
              disabled={favoriteIds.length === 0}
              style={({ pressed }) => [
                styles.clearBtn,
                favoriteIds.length === 0 && styles.clearBtnDisabled,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.clearBtnText}>
                {favoriteIds.length === 0 ? 'Đã trống' : 'Xóa danh sách'}
              </Text>
            </Pressable>
          </View>

          <Pressable
            onPress={() => navigation.navigate('MainApp')}
            style={({ pressed }) => [styles.homeBtn, pressed && styles.pressed]}
          >
            <Text style={styles.homeBtnText}>← Quay về Trang chủ</Text>
          </Pressable>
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
  sectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    color: COLORS.inkMuted,
    marginBottom: 10,
    marginTop: 6,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 18,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textCol: {
    flex: 1,
    marginRight: 10,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.ink,
  },
  rowSub: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  dangerCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 18,
  },
  dangerInfo: {
    marginBottom: 12,
  },
  dangerTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.ink,
  },
  dangerSub: {
    fontSize: 12,
    color: COLORS.inkMuted,
    marginTop: 3,
    lineHeight: 18,
  },
  clearBtn: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.heartSoft,
    borderWidth: 1,
    borderColor: COLORS.heartBorder,
    borderRadius: 11,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  clearBtnDisabled: {
    backgroundColor: COLORS.surfaceMuted,
    borderColor: COLORS.border,
  },
  clearBtnText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.heart,
  },
  homeBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.88,
  },
  homeBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});

export default SettingsScreen;
