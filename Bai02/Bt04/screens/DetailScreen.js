import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { PLACES } from '../data/places';
import { COLORS, SHADOWS } from '../styles/theme';

const DetailScreen = ({ route, navigation, savedIds, onToggleSave }) => {
  const place = route?.params?.place || PLACES[0];
  const isSaved = savedIds.includes(place.id);

  return (
    <View style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Ảnh chụp điểm đến cỡ lớn + nút Quay lại & Lưu */}
        <View style={styles.heroWrap}>
          <Image
            source={place.image}
            style={styles.heroImg}
            resizeMode="cover"
          />

          <View style={styles.overlayBar}>
            <TouchableOpacity
              style={[styles.circleBtn, SHADOWS.card]}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.backIcon}>← Quay lại</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.circleBtn, SHADOWS.card]}
              onPress={() => onToggleSave(place.id)}
            >
              <Text
                style={[
                  styles.heartText,
                  { color: isSaved ? COLORS.sunset : COLORS.ink },
                ]}
              >
                {isSaved ? '♥ Đã lưu' : '♡ Lưu'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.body}>
          <View style={styles.metaLine}>
            <View style={styles.regionPill}>
              <Text style={styles.regionText}>{place.region}</Text>
            </View>
            <Text style={styles.ratingText}>
              ★ {place.rating} ({place.reviews} đánh giá)
            </Text>
          </View>

          <Text style={styles.title}>{place.name}</Text>
          <Text style={styles.province}>📍 {place.province}, Việt Nam</Text>

          {/* 3 ô thông tin nhanh */}
          <View style={styles.infoGrid}>
            <View style={[styles.infoCell, SHADOWS.card]}>
              <Text style={styles.infoLabel}>Chi phí dự kiến</Text>
              <Text style={styles.infoVal}>{place.budget}</Text>
            </View>
            <View style={[styles.infoCell, SHADOWS.card]}>
              <Text style={styles.infoLabel}>Thời điểm đẹp</Text>
              <Text style={styles.infoVal}>{place.bestTime}</Text>
            </View>
            <View style={[styles.infoCell, SHADOWS.card]}>
              <Text style={styles.infoLabel}>Thời lượng</Text>
              <Text style={styles.infoVal}>{place.duration}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>GIỚI THIỆU CHI TIẾT</Text>
          <Text style={styles.description}>{place.description}</Text>

          <Text style={styles.sectionTitle}>TRẢI NGHIỆM NỔI BẬT</Text>
          <View style={styles.tagWrap}>
            {place.highlights.map((tag) => (
              <View key={tag} style={styles.tagPill}>
                <Text style={styles.tagText}>✓ {tag}</Text>
              </View>
            ))}
          </View>

          {/* Nút quay lại rõ ràng ở cuối trang */}
          <TouchableOpacity
            style={[styles.backCta, SHADOWS.card]}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backCtaText}>← Quay lại danh sách</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default DetailScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  heroWrap: {
    position: 'relative',
  },
  heroImg: {
    width: '100%',
    height: 270,
  },
  overlayBar: {
    position: 'absolute',
    top: 40,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  circleBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
  },
  backIcon: {
    color: COLORS.ink,
    fontSize: 13,
    fontWeight: '800',
  },
  heartText: {
    fontSize: 13,
    fontWeight: '800',
  },
  body: {
    padding: 18,
  },
  metaLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  regionPill: {
    backgroundColor: COLORS.skySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  regionText: {
    color: COLORS.skyAccent,
    fontSize: 11,
    fontWeight: '800',
  },
  ratingText: {
    color: COLORS.gold,
    fontSize: 12.5,
    fontWeight: '800',
  },
  title: {
    color: COLORS.ink,
    fontSize: 23,
    fontWeight: '900',
  },
  province: {
    color: COLORS.inkSecondary,
    fontSize: 13.5,
    fontWeight: '600',
    marginTop: 4,
  },
  infoGrid: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 16,
    marginBottom: 18,
  },
  infoCell: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  infoLabel: {
    color: COLORS.inkMuted,
    fontSize: 10.5,
    fontWeight: '700',
  },
  infoVal: {
    color: COLORS.navyDark,
    fontSize: 12.5,
    fontWeight: '900',
    marginTop: 3,
  },
  sectionTitle: {
    color: COLORS.inkMuted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  description: {
    color: COLORS.inkSecondary,
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 18,
  },
  tagWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 22,
  },
  tagPill: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  tagText: {
    color: COLORS.navyDark,
    fontSize: 12,
    fontWeight: '700',
  },
  backCta: {
    backgroundColor: COLORS.navyDark,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 24,
  },
  backCtaText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '900',
  },
});
