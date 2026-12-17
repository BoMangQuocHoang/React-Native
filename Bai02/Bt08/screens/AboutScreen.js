import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import TravelHeader from '../components/TravelHeader';
import { APP_INFO } from '../data/destinations';
import { COLORS, SHADOWS } from '../styles/theme';

const FEATURES = [
  {
    icon: 'layers-outline',
    title: 'Điều hướng đa tầng nhất quán',
    desc: 'Kết hợp Drawer Navigation (Giới thiệu, Cài đặt, Liên hệ), Bottom Tab Navigation (Trang chủ, Yêu thích, Cá nhân) và Stack Navigation (Chi tiết điểm đến).',
  },
  {
    icon: 'images-outline',
    title: '8 Địa điểm Việt Nam chân thực',
    desc: 'Trang chủ tích hợp banner nổi bật, thanh tìm kiếm, bộ lọc danh mục CategoryList và danh sách FlatList mượt mà.',
  },
  {
    icon: 'heart-outline',
    title: 'Đồng bộ Yêu thích tức thì',
    desc: 'Lưu hoặc bỏ thích ở bất kỳ màn hình nào, cập nhật trực tiếp huy hiệu Tab Bar và thống kê trên ProfileInfo.',
  },
];

const AboutScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <TravelHeader
          eyebrow="DRAWER · GIỚI THIỆU"
          title="Về TravellingApp"
          subtitle="Phiên bản 2.0 · WanderViet Luxury"
          onOpenDrawer={() => navigation.openDrawer()}
          showAvatar={false}
        />

        <View style={styles.body}>
          <View style={[styles.heroCard, SHADOWS.elevated]}>
            <Image
              source={APP_INFO.bannerImage}
              style={styles.heroImg}
              resizeMode="cover"
            />
            <View style={styles.heroBody}>
              <Text style={styles.heroTag}>BÀI TẬP 8 · REACT NATIVE</Text>
              <Text style={styles.heroTitle}>
                Ứng dụng Khám phá Địa điểm Du lịch Việt Nam
              </Text>
              <Text style={styles.heroDesc}>
                TravellingApp được xây dựng nhằm giúp người dùng tìm kiếm, lưu trữ
                và lập kế hoạch khám phá những danh thắng đặc sắc nhất trên khắp
                3 miền đất nước.
              </Text>
            </View>
          </View>

          <Text style={styles.sectionLabel}>KIẾN TRÚC & KỸ THUẬT ÁP DỤNG</Text>

          {FEATURES.map((feat) => (
            <View key={feat.title} style={[styles.featureCard, SHADOWS.card]}>
              <View style={styles.iconBox}>
                <Ionicons name={feat.icon} size={20} color={COLORS.primary} />
              </View>
              <View style={styles.featText}>
                <Text style={styles.featTitle}>{feat.title}</Text>
                <Text style={styles.featDesc}>{feat.desc}</Text>
              </View>
            </View>
          ))}

          <Pressable
            onPress={() => navigation.navigate('MainApp')}
            style={({ pressed }) => [styles.backHomeBtn, pressed && styles.pressed]}
          >
            <Ionicons name="compass-outline" size={18} color="#FFFFFF" />
            <Text style={styles.backHomeText}>Quay lại Trang chủ Khám phá</Text>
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
  heroCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    marginBottom: 20,
  },
  heroImg: {
    width: '100%',
    height: 170,
  },
  heroBody: {
    padding: 16,
  },
  heroTag: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  heroTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.ink,
    marginTop: 4,
  },
  heroDesc: {
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.inkSecondary,
    marginTop: 6,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    color: COLORS.inkMuted,
    marginBottom: 10,
  },
  featureCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    marginBottom: 12,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  featText: {
    flex: 1,
  },
  featTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.ink,
  },
  featDesc: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.inkSecondary,
    marginTop: 3,
  },
  backHomeBtn: {
    marginTop: 10,
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.9,
  },
  backHomeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    marginLeft: 8,
  },
});

export default AboutScreen;
