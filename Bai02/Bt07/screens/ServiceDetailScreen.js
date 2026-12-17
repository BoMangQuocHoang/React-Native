import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SERVICES } from '../data/services';
import { COLORS, SHADOWS } from '../styles/theme';

const ServiceDetailScreen = ({ route, navigation }) => {
  const service = route?.params?.service || SERVICES[0];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Ảnh dịch vụ cỡ lớn & nút quay lại */}
        <View style={styles.heroWrap}>
          <Image
            source={service.image}
            style={styles.heroImg}
            resizeMode="cover"
          />

          <View style={styles.overlayBar}>
            <Pressable
              onPress={() => navigation.goBack()}
              style={({ pressed }) => [
                styles.backBtn,
                SHADOWS.card,
                pressed && styles.btnPressed,
              ]}
            >
              <Text style={styles.backBtnText}>← Quay lại</Text>
            </Pressable>

            <View style={styles.ratingPill}>
              <Text style={styles.ratingText}>
                ★ {service.rating} ({service.reviews})
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.body}>
          {/* Nhãn danh mục & tên dịch vụ */}
          <View style={styles.metaRow}>
            <View style={styles.categoryPill}>
              <Text style={styles.categoryText}>{service.category}</Text>
            </View>
            {service.badge ? (
              <View style={styles.badgePill}>
                <Text style={styles.badgeText}>✦ {service.badge}</Text>
              </View>
            ) : null}
          </View>

          <Text style={styles.title}>{service.name}</Text>
          <Text style={styles.specialist}>👩‍⚕️ Phụ trách: {service.specialist}</Text>

          {/* 3 ô thông số nổi bật */}
          <View style={styles.metricsRow}>
            <View style={[styles.metricBox, SHADOWS.card]}>
              <Text style={styles.metricLabel}>Thời lượng</Text>
              <Text style={styles.metricValue}>⏱ {service.duration}</Text>
            </View>

            <View style={[styles.metricBox, SHADOWS.card]}>
              <Text style={styles.metricLabel}>Chi phí</Text>
              <Text style={[styles.metricValue, styles.priceValue]}>
                {service.priceLabel}
              </Text>
            </View>

            <View style={[styles.metricBox, SHADOWS.card]}>
              <Text style={styles.metricLabel}>Đánh giá</Text>
              <Text style={styles.metricValue}>★ {service.rating}/5</Text>
            </View>
          </View>

          {/* Mô tả chi tiết */}
          <Text style={styles.sectionHeading}>GIỚI THIỆU LIỆU TRÌNH</Text>
          <Text style={styles.description}>{service.description}</Text>

          {/* Bao gồm trong dịch vụ */}
          <Text style={styles.sectionHeading}>ĐÃ BAO GỒM TRONG GÓI</Text>
          <View style={[styles.cardBox, SHADOWS.card]}>
            {service.includes.map((item) => (
              <View key={item} style={styles.includeRow}>
                <View style={styles.checkCircle}>
                  <Text style={styles.checkMark}>✓</Text>
                </View>
                <Text style={styles.includeText}>{item}</Text>
              </View>
            ))}
          </View>

          {/* Quy trình thực hiện */}
          <Text style={styles.sectionHeading}>QUY TRÌNH THỰC HIỆN</Text>
          <View style={[styles.cardBox, SHADOWS.card]}>
            {service.steps.map((step, index) => (
              <View key={step} style={styles.stepRow}>
                <View style={styles.stepNumCircle}>
                  <Text style={styles.stepNum}>{index + 1}</Text>
                </View>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Thanh CTA cố định phía dưới */}
      <View style={[styles.bottomBar, SHADOWS.elevated]}>
        <View>
          <Text style={styles.bottomLabel}>
            Tổng gói · {service.duration}
          </Text>
          <Text style={styles.bottomPrice}>{service.priceLabel}</Text>
        </View>

        <Pressable
          onPress={() => navigation.navigate('Booking', { service })}
          style={({ pressed }) => [
            styles.bookBtn,
            pressed && styles.bookBtnPressed,
          ]}
        >
          <Text style={styles.bookBtnText}>Đặt lịch ngay →</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default ServiceDetailScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  screen: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  heroWrap: {
    position: 'relative',
    width: '100%',
    height: 270,
    backgroundColor: COLORS.surfaceMuted,
  },
  heroImg: {
    width: '100%',
    height: '100%',
  },
  overlayBar: {
    position: 'absolute',
    top: 14,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
  },
  btnPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
  backBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.ink,
  },
  ratingPill: {
    backgroundColor: 'rgba(20, 34, 30, 0.84)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FDE68A',
  },
  body: {
    paddingHorizontal: 16,
    paddingTop: 18,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  categoryPill: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  categoryText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  badgePill: {
    backgroundColor: COLORS.goldSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#92400E',
  },
  title: {
    fontSize: 23,
    fontWeight: '900',
    color: COLORS.ink,
    lineHeight: 30,
  },
  specialist: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.inkSecondary,
    marginTop: 6,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  metricBox: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  metricLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.inkMuted,
  },
  metricValue: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.ink,
    marginTop: 4,
  },
  priceValue: {
    color: COLORS.primary,
  },
  sectionHeading: {
    fontSize: 12,
    fontWeight: '900',
    color: COLORS.inkMuted,
    letterSpacing: 0.7,
    marginTop: 20,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.inkSecondary,
  },
  cardBox: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
  },
  includeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    fontSize: 12,
    fontWeight: '900',
    color: COLORS.primary,
  },
  includeText: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.ink,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  stepNumCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepNum: {
    fontSize: 11,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  stepText: {
    flex: 1,
    fontSize: 13.5,
    lineHeight: 20,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  bottomLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkMuted,
  },
  bottomPrice: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.primary,
  },
  bookBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: 14,
  },
  bookBtnPressed: {
    backgroundColor: COLORS.primaryDark,
    transform: [{ scale: 0.98 }],
  },
  bookBtnText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#FFFFFF',
  },
});
