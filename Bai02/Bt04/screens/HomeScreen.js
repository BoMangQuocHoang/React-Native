import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { PLACES, TRAVELER_PROFILE } from '../data/places';
import { COLORS, SHADOWS } from '../styles/theme';

const HomeScreen = ({ navigation, savedIds }) => {
  const featured = PLACES[0];
  const quickHighlights = PLACES.slice(1, 5);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Thanh chào phía trên */}
      <View style={styles.topRow}>
        <View>
          <Text style={styles.eyebrow}>WANDER VN · MULTISCREENAPP</Text>
          <Text style={styles.heading}>
            Xin chào, {TRAVELER_PROFILE.fullName}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.avatar}
          onPress={() => navigation.navigate('Cá nhân')}
        >
          <Text style={styles.avatarText}>{TRAVELER_PROFILE.initials}</Text>
        </TouchableOpacity>
      </View>

      {/* Hero Photo Banner */}
      <TouchableOpacity
        style={[styles.heroCard, SHADOWS.hero]}
        activeOpacity={0.9}
        onPress={() => navigation.navigate('Detail', { place: featured })}
      >
        <Image
          source={featured.image}
          style={styles.heroImg}
          resizeMode="cover"
        />
        <View style={styles.heroOverlay}>
          <View style={styles.heroPill}>
            <Text style={styles.heroPillText}>✨ ĐIỂM ĐẾN NỔI BẬT</Text>
          </View>
          <Text style={styles.heroTitle}>{featured.name}</Text>
          <Text style={styles.heroSub}>
            📍 {featured.province} · {featured.budget} · ★ {featured.rating}
          </Text>
        </View>
      </TouchableOpacity>

      {/* Nút điều hướng nhanh sang ListScreen */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          style={[styles.primaryBtn, SHADOWS.card]}
          onPress={() => navigation.navigate('Danh sách')}
        >
          <Text style={styles.primaryBtnText}>
            🗺️ Xem tất cả địa điểm ({PLACES.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.secondaryBtn, SHADOWS.card]}
          onPress={() => navigation.navigate('Cá nhân')}
        >
          <Text style={styles.secondaryBtnText}>
            ♥ Đã lưu ({savedIds.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Khám phá nhanh theo ảnh thực tế */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Khám phá Việt Nam</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Danh sách')}>
          <Text style={styles.seeAll}>Xem danh sách ›</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.hScroll}
      >
        {quickHighlights.map((place) => (
          <TouchableOpacity
            key={place.id}
            style={[styles.miniCard, SHADOWS.card]}
            activeOpacity={0.88}
            onPress={() => navigation.navigate('Detail', { place })}
          >
            <Image
              source={place.image}
              style={styles.miniImg}
              resizeMode="cover"
            />
            <View style={styles.miniBody}>
              <Text style={styles.miniRegion}>{place.region}</Text>
              <Text style={styles.miniTitle} numberOfLines={1}>
                {place.name}
              </Text>
              <Text style={styles.miniMeta} numberOfLines={1}>
                ★ {place.rating} · {place.budget}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Khối hướng dẫn luồng Stack Navigation */}
      <View style={[styles.tipCard, SHADOWS.card]}>
        <Text style={styles.tipTitle}>🧭 Điều hướng 3 màn hình (Stack + Tab)</Text>
        <Text style={styles.tipText}>
          Chạm vào bất kỳ ảnh điểm đến nào để chuyển sang{' '}
          <Text style={styles.tipBold}>DetailScreen</Text> bằng Stack Navigation,
          hoặc dùng Tab Bar bên dưới để chuyển giữa{' '}
          <Text style={styles.tipBold}>Trang chủ</Text>,{' '}
          <Text style={styles.tipBold}>Danh sách</Text> và{' '}
          <Text style={styles.tipBold}>Cá nhân</Text>.
        </Text>
      </View>
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  content: {
    paddingTop: 44,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  eyebrow: {
    color: COLORS.skyAccent,
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.9,
  },
  heading: {
    color: COLORS.ink,
    fontSize: 19,
    fontWeight: '900',
    marginTop: 2,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.navyDark,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.sunset,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },
  heroCard: {
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: COLORS.navyDark,
    marginBottom: 14,
    position: 'relative',
  },
  heroImg: {
    width: '100%',
    height: 215,
  },
  heroOverlay: {
    padding: 16,
    backgroundColor: COLORS.navyDark,
  },
  heroPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(224, 90, 71, 0.22)',
    borderWidth: 1,
    borderColor: COLORS.sunset,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
    marginBottom: 6,
  },
  heroPillText: {
    color: '#FDA4AF',
    fontSize: 10,
    fontWeight: '800',
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
  },
  heroSub: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 3,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  primaryBtn: {
    flex: 1.4,
    backgroundColor: COLORS.sunset,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '800',
  },
  secondaryBtn: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  secondaryBtnText: {
    color: COLORS.ink,
    fontSize: 12.5,
    fontWeight: '800',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    color: COLORS.ink,
    fontSize: 16.5,
    fontWeight: '900',
  },
  seeAll: {
    color: COLORS.skyAccent,
    fontSize: 12.5,
    fontWeight: '800',
  },
  hScroll: {
    gap: 12,
    paddingBottom: 6,
  },
  miniCard: {
    width: 190,
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  miniImg: {
    width: '100%',
    height: 118,
  },
  miniBody: {
    padding: 10,
  },
  miniRegion: {
    color: COLORS.skyAccent,
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  miniTitle: {
    color: COLORS.ink,
    fontSize: 14,
    fontWeight: '900',
    marginTop: 2,
  },
  miniMeta: {
    color: COLORS.inkMuted,
    fontSize: 11.5,
    fontWeight: '600',
    marginTop: 3,
  },
  tipCard: {
    marginTop: 14,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tipTitle: {
    color: COLORS.navyDark,
    fontSize: 13.5,
    fontWeight: '900',
    marginBottom: 4,
  },
  tipText: {
    color: COLORS.inkSecondary,
    fontSize: 12.5,
    lineHeight: 19,
  },
  tipBold: {
    color: COLORS.sunset,
    fontWeight: '800',
  },
});
