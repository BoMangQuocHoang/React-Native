import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BookingSummary from '../components/BookingSummary';
import {
  BOOKING_DATES,
  SERVICES,
  STUDIO_INFO,
  TIME_SLOTS,
} from '../data/services';
import { COLORS, SHADOWS } from '../styles/theme';

const ConfirmationScreen = ({ route, navigation }) => {
  const params = route?.params || {};
  const service = params.service || SERVICES[0];
  const selectedDate = params.selectedDate || BOOKING_DATES[0];
  const selectedTime = params.selectedTime || TIME_SLOTS[1];
  const customerName = params.customerName || 'Khách hàng';
  const customerPhone = params.customerPhone || '';
  const note = params.note || '';
  const bookingCode = params.bookingCode || 'BK-1712-842';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Thẻ trạng thái xác nhận thành công */}
        <View style={[styles.heroSuccess, SHADOWS.elevated]}>
          <View style={styles.checkBadge}>
            <Text style={styles.checkIcon}>✓</Text>
          </View>
          <Text style={styles.successEyebrow}>BƯỚC 3/3 · HOÀN TẤT ĐẶT LỊCH</Text>
          <Text style={styles.successTitle}>Đặt lịch thành công!</Text>
          <Text style={styles.successDesc}>
            Cảm ơn <Text style={styles.boldName}>{customerName}</Text>. Lịch hẹn
            của bạn tại {STUDIO_INFO.brandName} đã được ghi nhận.
          </Text>
        </View>

        {/* Phiếu thông tin đặt lịch chi tiết */}
        <BookingSummary
          service={service}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          customerName={customerName}
          customerPhone={customerPhone}
          note={note}
          bookingCode={bookingCode}
          status="confirmed"
        />

        {/* Thẻ địa điểm & lưu ý */}
        <View style={[styles.infoCard, SHADOWS.card]}>
          <Text style={styles.infoTitle}>📍 Địa điểm & Hướng dẫn</Text>
          <Text style={styles.infoLine}>
            • Địa chỉ: {STUDIO_INFO.address}
          </Text>
          <Text style={styles.infoLine}>
            • Vui lòng có mặt trước giờ hẹn 10 phút để thưởng thức trà thảo mộc
            và thay trang phục thư giãn.
          </Text>
          <Text style={styles.infoLine}>
            • Cần đổi ngày hoặc khung giờ? Nhấn nút "Thay đổi lịch hẹn" bên dưới
            để chỉnh sửa ngay.
          </Text>
        </View>
      </ScrollView>

      {/* Thanh hành động quay lại chỉnh sửa hoặc về trang chủ */}
      <View style={[styles.bottomBar, SHADOWS.elevated]}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [
            styles.editBtn,
            pressed && styles.btnPressed,
          ]}
        >
          <Text style={styles.editBtnText}>← Thay đổi lịch hẹn</Text>
        </Pressable>

        <Pressable
          onPress={() => navigation.popToTop()}
          style={({ pressed }) => [
            styles.homeBtn,
            pressed && styles.homeBtnPressed,
          ]}
        >
          <Text style={styles.homeBtnText}>Về trang chủ</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default ConfirmationScreen;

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
    padding: 16,
    paddingBottom: 28,
    gap: 16,
  },
  heroSuccess: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 22,
    padding: 20,
    alignItems: 'center',
  },
  checkBadge: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.28)',
    marginBottom: 12,
  },
  checkIcon: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  successEyebrow: {
    fontSize: 11,
    fontWeight: '800',
    color: '#A7F3D0',
    letterSpacing: 0.8,
  },
  successTitle: {
    fontSize: 23,
    fontWeight: '900',
    color: '#FFFFFF',
    marginTop: 4,
  },
  successDesc: {
    fontSize: 13.5,
    lineHeight: 20,
    color: '#E6F4F1',
    textAlign: 'center',
    marginTop: 6,
  },
  boldName: {
    fontWeight: '900',
    color: '#FFFFFF',
  },
  infoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 7,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.ink,
    marginBottom: 2,
  },
  infoLine: {
    fontSize: 12.5,
    lineHeight: 19,
    color: COLORS.inkSecondary,
    fontWeight: '600',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  editBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 13,
    borderRadius: 14,
    backgroundColor: COLORS.goldSoft,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
  },
  editBtnText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#92400E',
  },
  homeBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 13,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
  },
  homeBtnPressed: {
    backgroundColor: COLORS.primaryDark,
    transform: [{ scale: 0.985 }],
  },
  homeBtnText: {
    fontSize: 13.5,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  btnPressed: {
    opacity: 0.86,
  },
});
