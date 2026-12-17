import React, { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ServiceCard from '../components/ServiceCard';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  STUDIO_INFO,
} from '../data/services';
import { COLORS, SHADOWS } from '../styles/theme';

const HomeScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SERVICES.filter((item) => {
      const matchCategory =
        selectedCategory === 'Tất cả' || item.category === selectedCategory;
      const matchQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query);
      return matchCategory && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleOpenService = (service) => {
    navigation.navigate('ServiceDetail', { service });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header thương hiệu & thông tin sinh viên */}
        <View style={styles.headerRow}>
          <View style={styles.brandBlock}>
            <Text style={styles.eyebrow}>
              {STUDIO_INFO.appName.toUpperCase()} · {STUDIO_INFO.brandName.toUpperCase()}
            </Text>
            <Text style={styles.greeting}>Xin chào, {STUDIO_INFO.studentName}</Text>
            <Text style={styles.subGreeting}>
              📍 {STUDIO_INFO.address} · {STUDIO_INFO.openHours}
            </Text>
          </View>

          <View style={[styles.avatar, SHADOWS.card]}>
            <Text style={styles.avatarText}>{STUDIO_INFO.initials}</Text>
          </View>
        </View>

        {/* Banner ảnh thực tế Studio */}
        <Pressable
          onPress={() => handleOpenService(SERVICES[0])}
          style={({ pressed }) => [
            styles.bannerCard,
            SHADOWS.hero,
            pressed && styles.bannerPressed,
          ]}
        >
          <Image
            source={STUDIO_INFO.bannerImage}
            style={styles.bannerImg}
            resizeMode="cover"
          />
          <View style={styles.bannerScrim} />

          <View style={styles.bannerContent}>
            <View style={styles.bannerTopRow}>
              <View style={styles.promoPill}>
                <Text style={styles.promoText}>✨ ƯU ĐÃI ĐẶT ONLINE -15%</Text>
              </View>
              <View style={styles.openPill}>
                <Text style={styles.openText}>Đang mở cửa</Text>
              </View>
            </View>

            <Text style={styles.bannerTitle}>
              Thư giãn chuẩn 5★ tại {STUDIO_INFO.brandName}
            </Text>
            <Text style={styles.bannerSubtitle}>
              Chọn liệu trình yêu thích, đặt lịch nhanh trong 30 giây và chủ động
              thay đổi khung giờ linh hoạt.
            </Text>

            <View style={styles.bannerCtaRow}>
              <View style={styles.bannerCtaBtn}>
                <Text style={styles.bannerCtaText}>Đặt liệu trình nổi bật →</Text>
              </View>
              <Text style={styles.bannerStat}>{SERVICES.length} dịch vụ</Text>
            </View>
          </View>
        </Pressable>

        {/* Thanh tìm kiếm dịch vụ */}
        <View style={[styles.searchBox, SHADOWS.card]}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Tìm massage đá nóng, chăm sóc da, xông hơi..."
            placeholderTextColor={COLORS.inkMuted}
            style={styles.searchInput}
          />
          {searchQuery.length > 0 ? (
            <Pressable
              onPress={() => setSearchQuery('')}
              style={styles.clearBtn}
            >
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          ) : null}
        </View>

        {/* Bộ lọc danh mục */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryRow}
        >
          {SERVICE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <Pressable
                key={category}
                onPress={() => setSelectedCategory(category)}
                style={({ pressed }) => [
                  styles.categoryChip,
                  active && styles.categoryChipActive,
                  pressed && styles.chipPressed,
                ]}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    active && styles.categoryChipTextActive,
                  ]}
                >
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Tiêu đề danh sách dịch vụ */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Danh sách dịch vụ</Text>
            <Text style={styles.sectionSub}>
              Chạm một dịch vụ để xem chi tiết & đặt lịch hẹn
            </Text>
          </View>
          <View style={styles.countBadge}>
            <Text style={styles.countBadgeText}>
              {filteredServices.length} gói
            </Text>
          </View>
        </View>

        {/* Danh sách ServiceCard */}
        {filteredServices.length === 0 ? (
          <View style={[styles.emptyCard, SHADOWS.card]}>
            <Text style={styles.emptyTitle}>Không tìm thấy dịch vụ phù hợp</Text>
            <Text style={styles.emptyDesc}>
              Thử xóa từ khóa hoặc chuyển về mục "Tất cả" để xem toàn bộ liệu trình.
            </Text>
            <Pressable
              onPress={() => {
                setSearchQuery('');
                setSelectedCategory('Tất cả');
              }}
              style={styles.resetBtn}
            >
              <Text style={styles.resetBtnText}>Hiển thị tất cả dịch vụ</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.listWrap}>
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onPress={handleOpenService}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  screen: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 32,
    gap: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  brandBlock: {
    flex: 1,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 0.7,
  },
  greeting: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.ink,
    marginTop: 2,
  },
  subGreeting: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.goldBorder,
  },
  avatarText: {
    fontSize: 15,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  bannerCard: {
    borderRadius: 22,
    overflow: 'hidden',
    minHeight: 205,
    justifyContent: 'flex-end',
    backgroundColor: COLORS.primaryDark,
  },
  bannerPressed: {
    opacity: 0.94,
    transform: [{ scale: 0.99 }],
  },
  bannerImg: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  bannerScrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(11, 45, 40, 0.62)',
  },
  bannerContent: {
    padding: 16,
  },
  bannerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  promoPill: {
    backgroundColor: 'rgba(197, 143, 54, 0.92)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  promoText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.4,
  },
  openPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  openText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#ECFDF5',
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FFFFFF',
    lineHeight: 26,
  },
  bannerSubtitle: {
    fontSize: 12.5,
    lineHeight: 18,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 5,
  },
  bannerCtaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  bannerCtaBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 12,
  },
  bannerCtaText: {
    fontSize: 12,
    fontWeight: '900',
    color: COLORS.primaryDark,
  },
  bannerStat: {
    fontSize: 12,
    fontWeight: '800',
    color: '#CCFBF1',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    height: 46,
    gap: 8,
  },
  searchIcon: {
    fontSize: 15,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.ink,
    fontWeight: '600',
  },
  clearBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.inkSecondary,
  },
  categoryRow: {
    gap: 8,
    paddingRight: 8,
  },
  categoryChip: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryChipActive: {
    backgroundColor: COLORS.ink,
    borderColor: COLORS.ink,
  },
  chipPressed: {
    opacity: 0.85,
  },
  categoryChipText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.ink,
  },
  sectionSub: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  countBadge: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  countBadgeText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  listWrap: {
    gap: 14,
  },
  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.ink,
  },
  emptyDesc: {
    fontSize: 13,
    color: COLORS.inkMuted,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 19,
  },
  resetBtn: {
    marginTop: 14,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  resetBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
